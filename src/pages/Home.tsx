import React from 'react';
import { Box, Button, Container, Grid, Typography, Card, CardContent, CardMedia, CardActions, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: theme.palette.common.white,
  padding: theme.spacing(12, 0),
  marginBottom: theme.spacing(6),
  borderRadius: theme.shape.borderRadius,
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)',
  },
}));

const features = [
  {
    title: 'Support Causes You Care About',
    description: 'Find and donate to campaigns that align with your values and make a real impact.',
    icon: '❤️',
  },
  {
    title: 'Transparent Donations',
    description: 'Track how your donations are being used with complete transparency and real-time updates.',
    icon: '🔍',
  },
  {
    title: 'Secure Payments',
    description: 'Your donations are processed securely with industry-standard encryption and fraud protection.',
    icon: '🔒',
  },
];

const Home: React.FC = () => {
  const theme = useTheme();

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom>
                Make a Difference Today
              </Typography>
              <Typography variant="h5" component="p" paragraph>
                Join thousands of donors supporting causes that matter. Your contribution can help change lives.
              </Typography>
              <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
                <Button
                  component={Link}
                  to="/campaigns"
                  variant="contained"
                  color="secondary"
                  size="large"
                >
                  Donate Now
                </Button>
                <Button
                  component={Link}
                  to="/signup"
                  variant="outlined"
                  color="inherit"
                  size="large"
                  sx={{
                    color: 'white',
                    borderColor: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Create Campaign
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/images/hero-illustration.svg"
                alt="People donating"
                sx={{
                  width: '100%',
                  maxWidth: '600px',
                  height: 'auto',
                  display: 'block',
                  mx: 'auto',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom>
          Why Choose Our Platform
        </Typography>
        <Typography variant="subtitle1" color="textSecondary" align="center" paragraph>
          We make it easy to support the causes you care about
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <FeatureCard>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h4" align="center" gutterBottom>
                    {feature.icon}
                  </Typography>
                  <Typography variant="h5" component="h3" gutterBottom align="center">
                    {feature.title}
                  </Typography>
                  <Typography color="textSecondary" align="center">
                    {feature.description}
                  </Typography>
                </CardContent>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: theme.palette.grey[100],
          py: 8,
          borderRadius: theme.shape.borderRadius,
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography variant="h4" component="h2" gutterBottom>
              Ready to Make an Impact?
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
              Join our community of donors and help make the world a better place, one donation at a time.
            </Typography>
            <Button
              component={Link}
              to="/signup"
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 2 }}
            >
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
