const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Mock database - In a real application, you would use a proper database
const farmers = [];

// JWT secret key - In production, this should be an environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-here';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, farmer) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.farmer = farmer;
    next();
  });
};

// Generate JWT token
const generateToken = (farmer) => {
  return jwt.sign(
    { 
      id: farmer.id, 
      email: farmer.email,
      firstName: farmer.firstName,
      lastName: farmer.lastName 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
};

// Registration endpoint
router.post('/register', async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      phoneNumber,
      farmLocation,
      farmDetails,
      experience,
      preferredLanguage
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Check if email already exists
    const existingFarmer = farmers.find(f => f.email === email);
    if (existingFarmer) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create farmer object
    const farmer = {
      id: Date.now().toString(), // Simple ID generation
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phoneNumber,
      farmLocation,
      farmDetails,
      experience,
      preferredLanguage,
      isVerified: false,
      registrationDate: new Date().toISOString(),
      profilePicture: null
    };

    // Store farmer (in real app, save to database)
    farmers.push(farmer);

    // Generate token
    const token = generateToken(farmer);

    // Remove password from response
    const { password: _, ...farmerResponse } = farmer;

    res.status(201).json({
      message: 'Registration successful',
      token,
      farmer: farmerResponse
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find farmer by email
    const farmer = farmers.find(f => f.email === email);
    if (!farmer) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, farmer.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate token
    const token = generateToken(farmer);

    // Remove password from response
    const { password: _, ...farmerResponse } = farmer;

    res.json({
      message: 'Login successful',
      token,
      farmer: farmerResponse
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Token validation endpoint
router.get('/validate', authenticateToken, (req, res) => {
  try {
    // Find farmer by ID from token
    const farmer = farmers.find(f => f.id === req.farmer.id);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    // Remove password from response
    const { password: _, ...farmerResponse } = farmer;

    res.json({
      message: 'Token is valid',
      farmer: farmerResponse
    });

  } catch (error) {
    console.error('Token validation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Profile update endpoint
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const farmerId = req.farmer.id;
    const updates = req.body;

    // Find farmer
    const farmerIndex = farmers.findIndex(f => f.id === farmerId);
    if (farmerIndex === -1) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    // Update farmer data (exclude sensitive fields)
    const allowedUpdates = [
      'firstName', 'lastName', 'phoneNumber', 'farmLocation', 
      'farmDetails', 'experience', 'preferredLanguage', 'profilePicture'
    ];
    
    const filteredUpdates = {};
    Object.keys(updates).forEach(key => {
      if (allowedUpdates.includes(key)) {
        filteredUpdates[key] = updates[key];
      }
    });

    farmers[farmerIndex] = { ...farmers[farmerIndex], ...filteredUpdates };

    // Remove password from response
    const { password: _, ...farmerResponse } = farmers[farmerIndex];

    res.json({
      message: 'Profile updated successfully',
      farmer: farmerResponse
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Password reset request endpoint
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Find farmer by email
    const farmer = farmers.find(f => f.email === email);
    if (!farmer) {
      // Don't reveal if email exists or not for security
      return res.json({ message: 'If the email is registered, you will receive a password reset link' });
    }

    // In a real application, you would send an email with a reset token
    // For now, just return a success message
    res.json({ message: 'If the email is registered, you will receive a password reset link' });

  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Password reset endpoint
router.post('/reset-password', async (req, res) => {
  try {
    const { email, newPassword, resetToken } = req.body;

    if (!email || !newPassword || !resetToken) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // In a real application, you would verify the reset token
    // For now, just update the password if email exists
    const farmerIndex = farmers.findIndex(f => f.email === email);
    if (farmerIndex === -1) {
      return res.status(404).json({ message: 'Invalid reset token or email' });
    }

    // Hash new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    farmers[farmerIndex].password = hashedPassword;

    res.json({ message: 'Password reset successful' });

  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
