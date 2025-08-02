import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Avatar,
  Divider,
} from '@mui/material';
import { 
  Agriculture, 
  Home, 
  CalendarToday, 
  Menu as MenuIcon, 
  Cloud,
  Nature,
  Emergency,
  Person,
  Logout,
  Login
} from '@mui/icons-material';
import { designTokens } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState<null | HTMLElement>(null);
  
  const { farmer, isAuthenticated, logout } = useAuth();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleUserMenuClose();
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{ 
        background: `linear-gradient(135deg, ${designTokens.colors.primary[600]} 0%, ${designTokens.colors.primary[700]} 50%, ${designTokens.colors.primary[800]} 100%)`,
        borderBottom: `1px solid ${designTokens.colors.primary[500]}`,
        boxShadow: designTokens.shadows.sm,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ px: 0, py: designTokens.spacing[2] }}>
          {/* Logo and Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: designTokens.spacing[1], sm: designTokens.spacing[2] },
                p: { xs: designTokens.spacing[1], sm: designTokens.spacing[2] },
                borderRadius: designTokens.borderRadius.lg,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Agriculture sx={{ fontSize: { xs: 24, sm: 32 }, color: designTokens.colors.primary[200] }} />
              <Box>
                <Typography 
                  variant="h6" 
                  component="div" 
                  sx={{ 
                    fontWeight: designTokens.typography.fontWeight.bold,
                    fontSize: { xs: designTokens.typography.fontSize.lg, sm: designTokens.typography.fontSize.xl },
                    lineHeight: designTokens.typography.lineHeight.tight,
                    color: 'white',
                  }}
                >
                  🌱 AgriGuru
                </Typography>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    opacity: 0.9,
                    fontSize: { xs: designTokens.typography.fontSize.xs, sm: designTokens.typography.fontSize.sm },
                    display: { xs: 'none', sm: 'flex' },
                    alignItems: 'center',
                    gap: designTokens.spacing[1],
                    color: designTokens.colors.primary[100],
                  }}
                >
                  <Agriculture sx={{ fontSize: 12 }} />
                  Intelligent Agricultural Advisory
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Navigation */}
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                onClick={handleMenuOpen}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
                }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                PaperProps={{
                  sx: {
                    mt: 1,
                    background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)',
                    color: 'white',
                    '& .MuiMenuItem-root': {
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)'
                      }
                    }
                  }
                }}
              >
                <MenuItem
                  component={Link}
                  to="/"
                  onClick={handleMenuClose}
                  sx={{
                    bgcolor: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1.5
                  }}
                >
                  <Home sx={{ fontSize: 20 }} />
                  Home
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/crop-calendar"
                  onClick={handleMenuClose}
                  sx={{
                    bgcolor: location.pathname === '/crop-calendar' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1.5
                  }}
                >
                  <CalendarToday sx={{ fontSize: 20 }} />
                  Calendar
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/weather"
                  onClick={handleMenuClose}
                  sx={{
                    bgcolor: location.pathname === '/weather' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1.5
                  }}
                >
                  <Cloud sx={{ fontSize: 20 }} />
                  Weather
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/soil-test-booking"
                  onClick={handleMenuClose}
                  sx={{
                    bgcolor: location.pathname === '/soil-test-booking' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1.5
                  }}
                >
                  <Nature sx={{ fontSize: 20 }} />
                  Soil Test
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/sos-emergency"
                  onClick={handleMenuClose}
                  sx={{
                    bgcolor: location.pathname === '/sos-emergency' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1.5,
                    color: '#FF5252'
                  }}
                >
                  <Emergency sx={{ fontSize: 20 }} />
                  Emergency
                </MenuItem>
                
                {/* Mobile Authentication Menu Items */}
                {isAuthenticated ? (
                  <>
                    <MenuItem sx={{ px: 3, py: 1.5, flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {farmer?.firstName} {farmer?.lastName}
                      </Typography>
                      <Typography variant="caption" color="rgba(255,255,255,0.7)">
                        {farmer?.email}
                      </Typography>
                    </MenuItem>
                    <MenuItem
                      onClick={handleMenuClose}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        py: 1.5
                      }}
                    >
                      <Person sx={{ fontSize: 20 }} />
                      Profile
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        handleLogout();
                        handleMenuClose();
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        py: 1.5
                      }}
                    >
                      <Logout sx={{ fontSize: 20 }} />
                      Logout
                    </MenuItem>
                  </>
                ) : (
                  <>
                    <MenuItem
                      onClick={() => {
                        handleLogin();
                        handleMenuClose();
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        py: 1.5
                      }}
                    >
                      <Login sx={{ fontSize: 20 }} />
                      Login
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        handleRegister();
                        handleMenuClose();
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        py: 1.5,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.2)'
                        }
                      }}
                    >
                      <Person sx={{ fontSize: 20 }} />
                      Register
                    </MenuItem>
                  </>
                )}
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                component={Link}
                to="/"
                color="inherit"
                startIcon={<Home />}
                sx={{
                  bgcolor: location.pathname === '/' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  border: location.pathname === '/' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                  '&:hover': { 
                    bgcolor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Home
              </Button>
              <Button
                component={Link}
                to="/crop-calendar"
                color="inherit"
                startIcon={<CalendarToday />}
                sx={{
                  bgcolor: location.pathname === '/crop-calendar' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  border: location.pathname === '/crop-calendar' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                  '&:hover': { 
                    bgcolor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Calendar
              </Button>
              <Button
                component={Link}
                to="/weather"
                color="inherit"
                startIcon={<Cloud />}
                sx={{
                  bgcolor: location.pathname === '/weather' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  border: location.pathname === '/weather' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                  '&:hover': { 
                    bgcolor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Weather
              </Button>
              <Button
                component={Link}
                to="/soil-test-booking"
                color="inherit"
                startIcon={<Nature />}
                sx={{
                  bgcolor: location.pathname === '/soil-test-booking' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  border: location.pathname === '/soil-test-booking' ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                  '&:hover': { 
                    bgcolor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Soil Test
              </Button>

              {/* Authentication Section */}
              <Box sx={{ ml: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                {isAuthenticated ? (
                  <>
                    <IconButton
                      onClick={handleUserMenuOpen}
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.1)',
                        borderRadius: 2,
                        p: 1,
                        '&:hover': { 
                          bgcolor: 'rgba(255,255,255,0.2)',
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: designTokens.colors.primary[400],
                        fontSize: '14px'
                      }}>
                        {farmer?.firstName?.[0]}{farmer?.lastName?.[0]}
                      </Avatar>
                    </IconButton>
                    <Menu
                      anchorEl={userMenuAnchorEl}
                      open={Boolean(userMenuAnchorEl)}
                      onClose={handleUserMenuClose}
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                      }}
                      PaperProps={{
                        sx: {
                          mt: 1,
                          background: 'rgba(255,255,255,0.95)',
                          backdropFilter: 'blur(10px)',
                          color: 'text.primary',
                          minWidth: 200,
                          '& .MuiMenuItem-root': {
                            '&:hover': {
                              bgcolor: 'rgba(25, 118, 210, 0.1)'
                            }
                          }
                        }
                      }}
                    >
                      <MenuItem sx={{ px: 2, py: 1.5, flexDirection: 'column', alignItems: 'flex-start' }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {farmer?.firstName} {farmer?.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {farmer?.email}
                        </Typography>
                      </MenuItem>
                      <Divider />
                      <MenuItem onClick={handleUserMenuClose} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.5 }}>
                        <Person sx={{ fontSize: 20 }} />
                        Profile
                      </MenuItem>
                      <MenuItem onClick={handleLogout} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.5 }}>
                        <Logout sx={{ fontSize: 20 }} />
                        Logout
                      </MenuItem>
                    </Menu>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={handleLogin}
                      color="inherit"
                      startIcon={<Login />}
                      sx={{
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        fontWeight: 600,
                        border: '1px solid rgba(255,255,255,0.3)',
                        '&:hover': { 
                          bgcolor: 'rgba(255,255,255,0.15)',
                          border: '1px solid rgba(255,255,255,0.5)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      onClick={handleRegister}
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.9)',
                        color: designTokens.colors.primary[700],
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        fontWeight: 600,
                        '&:hover': { 
                          bgcolor: 'white',
                          transform: 'translateY(-1px)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Register
                    </Button>
                  </>
                )}
              </Box>
              <IconButton
                component={Link}
                to="/sos-emergency"
                size="small"
                sx={{
                  bgcolor: '#D32F2F',
                  color: 'white',
                  borderRadius: 2,
                  ml: 1,
                  '&:hover': { 
                    bgcolor: '#B71C1C',
                    transform: 'scale(1.05)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <Emergency sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
