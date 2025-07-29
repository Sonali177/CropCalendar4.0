import React from 'react';
import { Box, Container, Typography, Button, useTheme, useMediaQuery } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import EcoIcon from '@mui/icons-material/Nature';
import EmergencyIcon from '@mui/icons-material/Emergency';
import ActionTile from '../components/ActionTile';
import SOSButton from '../components/SOSButton';
import { CropCalendarAPI } from '../services/api';
import { designTokens } from '../theme/theme';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const handleSOSEmergency = async (emergencyData: any) => {
    try {
      console.log('SOS Emergency Data:', emergencyData);
      const response = await CropCalendarAPI.submitSOSEmergency(emergencyData);
      console.log('Emergency submitted successfully:', response);
      
      alert(`Emergency request submitted! 
      Ticket #: ${response.ticketNumber}
      Estimated response time: ${response.estimatedResponseTime}
      
      Emergency responders have been notified.`);
      
    } catch (error) {
      console.error('Failed to submit emergency:', error);
      alert('Failed to submit emergency request. Please try again or call 911 for immediate assistance.');
    }
  };

  const modules = [
    {
      title: 'Crop Calendar',
      subtitle: 'Personalized calendars with satellite data',
      icon: <AgricultureIcon />,
      path: '/crop-calendar',
      color: 'primary' as const,
      size: 'lg' as const
    },
    {
      title: 'Weather',
      subtitle: 'Real-time conditions & forecasts',
      icon: <WbSunnyIcon />,
      path: '/weather',
      color: 'warning' as const,
      size: 'md' as const
    },
    {
      title: 'Sustainable Practices',
      subtitle: 'Eco-friendly farming tips',
      icon: <EcoIcon />,
      path: '/sustainable-practices',
      color: 'earth' as const,
      size: 'md' as const
    },
    {
      title: 'SOS Emergency',
      subtitle: 'Agricultural assistance',
      icon: <EmergencyIcon />,
      path: '/sos-emergency',
      color: 'secondary' as const,
      size: 'md' as const,
      badge: '24/7'
    }
  ];

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        py: { xs: 3, sm: 4, md: 6 },
        px: { xs: 2, sm: 3 }
      }}
    >
      {/* SOS Emergency Button - Fixed Position */}
      <SOSButton onEmergencySubmit={handleSOSEmergency} />

      {/* Hero Section */}
      <Box sx={{ 
        textAlign: 'center', 
        mb: { xs: 4, sm: 5, md: 6 },
        px: { xs: 1, sm: 2 }
      }}>
        <Typography 
          variant={isMobile ? 'h3' : 'h2'} 
          component="h1" 
          gutterBottom 
          sx={{ 
            fontWeight: designTokens.typography.fontWeight.bold,
            background: `linear-gradient(45deg, ${designTokens.colors.primary[600]}, ${designTokens.colors.primary[800]})`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: { xs: 2, sm: 3 },
          }}
        >
          CropCalendar
        </Typography>
        
        <Typography 
          variant={isMobile ? 'h6' : 'h5'} 
          color="text.secondary" 
          sx={{ 
            mb: { xs: 2, sm: 3 },
            fontWeight: designTokens.typography.fontWeight.medium,
            lineHeight: designTokens.typography.lineHeight.relaxed,
          }}
        >
          Smart Agricultural Solutions Powered by Satellite Data
        </Typography>
        
        <Typography 
          variant={isMobile ? 'body2' : 'body1'} 
          color="text.secondary" 
          sx={{ 
            maxWidth: { xs: '100%', sm: 600 }, 
            mx: 'auto',
            lineHeight: designTokens.typography.lineHeight.relaxed,
          }}
        >
          Optimize your farming with AI-driven insights, real-time weather data, 
          and sustainable agricultural practices tailored to your location.
        </Typography>
      </Box>

      {/* Modules Tile Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: { xs: 2, sm: 3, md: 4 },
          justifyItems: 'center',
          mb: { xs: 4, sm: 5, md: 6 },
          maxWidth: '100%',
          mx: 'auto',
        }}
      >
        {modules.map((module) => (
          <ActionTile
            key={module.title}
            title={module.title}
            subtitle={module.subtitle}
            icon={module.icon}
            color={module.color}
            size={isMobile ? 'sm' : module.size}
            onClick={() => navigate(module.path)}
            badge={module.badge}
          />
        ))}
      </Box>

      {/* Features Section */}
      <Box 
        sx={{ 
          backgroundColor: designTokens.colors.neutral[50],
          borderRadius: designTokens.borderRadius.xl,
          p: { xs: 3, sm: 4, md: 5 },
          mb: { xs: 4, sm: 5, md: 6 },
          border: `1px solid ${designTokens.colors.neutral[200]}`,
        }}
      >
        <Typography 
          variant={isMobile ? 'h5' : 'h4'} 
          component="h2"
          textAlign="center"
          gutterBottom
          sx={{
            fontWeight: designTokens.typography.fontWeight.bold,
            color: designTokens.colors.primary[800],
            mb: { xs: 3, sm: 4 },
          }}
        >
          Why Choose CropCalendar?
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(3, 1fr)',
            },
            gap: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {[
            {
              title: 'Real-time Satellite Data',
              description: 'Get up-to-date vegetation indices, soil moisture, and weather conditions for your location.',
              color: designTokens.colors.accent[600],
            },
            {
              title: 'Personalized Calendar',
              description: 'Receive customized planting, fertilization, and harvesting schedules based on your specific crop and location.',
              color: designTokens.colors.primary[600],
            },
            {
              title: 'Yield Optimization',
              description: 'Maximize your crop yield with data-driven insights and optimal timing recommendations.',
              color: designTokens.colors.earth[600],
            },
          ].map((feature, index) => (
            <Box
              key={index}
              sx={{
                backgroundColor: 'white',
                p: { xs: 3, sm: 4 },
                borderRadius: designTokens.borderRadius.lg,
                textAlign: 'center',
                boxShadow: designTokens.shadows.sm,
                border: `1px solid ${designTokens.colors.neutral[200]}`,
              }}
            >
              <Typography 
                variant={isMobile ? 'h6' : 'h5'}
                gutterBottom
                sx={{
                  fontWeight: designTokens.typography.fontWeight.semibold,
                  color: feature.color,
                  mb: 2,
                }}
              >
                {feature.title}
              </Typography>
              <Typography 
                variant={isMobile ? 'body2' : 'body1'}
                color="text.secondary"
                sx={{
                  lineHeight: designTokens.typography.lineHeight.relaxed,
                }}
              >
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* CTA Section */}
      <Box 
        sx={{ 
          textAlign: 'center',
          backgroundColor: designTokens.colors.primary[50],
          borderRadius: designTokens.borderRadius.xl,
          p: { xs: 3, sm: 4, md: 5 },
          border: `1px solid ${designTokens.colors.primary[100]}`,
        }}
      >
        <Typography 
          variant={isMobile ? 'h6' : 'h5'} 
          gutterBottom
          sx={{
            fontWeight: designTokens.typography.fontWeight.semibold,
            color: designTokens.colors.primary[800],
            mb: { xs: 1, sm: 2 },
          }}
        >
          Ready to Transform Your Farming?
        </Typography>
        
        <Typography 
          variant={isMobile ? 'body2' : 'body1'} 
          color="text.secondary" 
          sx={{ 
            mb: { xs: 2, sm: 3 },
            lineHeight: designTokens.typography.lineHeight.relaxed,
          }}
        >
          Start with our intelligent crop calendar generator
        </Typography>
        
        <Button 
          variant="contained" 
          size={isMobile ? 'medium' : 'large'}
          onClick={() => navigate('/crop-calendar')}
          sx={{ 
            px: { xs: 3, sm: 4 }, 
            py: { xs: 1, sm: 1.5 },
            borderRadius: designTokens.borderRadius.lg,
            fontWeight: designTokens.typography.fontWeight.semibold,
            textTransform: 'none',
            fontSize: isMobile ? designTokens.typography.fontSize.sm : designTokens.typography.fontSize.base,
            boxShadow: designTokens.shadows.md,
            '&:hover': {
              boxShadow: designTokens.shadows.lg,
              transform: 'translateY(-1px)',
            },
          }}
        >
          Get Started
        </Button>
      </Box>
    </Container>
  );
};

export default HomePage;
