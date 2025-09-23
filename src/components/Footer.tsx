import React from 'react';
import { Box, Container, Grid, Link, Typography, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="primary" gutterBottom>
              Donation Platform
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Making a difference, one donation at a time. Join us in supporting causes that matter.
            </Typography>
          </Grid>
          
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" gutterBottom>Explore</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <li><Link component={RouterLink} to="/campaigns" color="text.secondary" underline="hover" display="block" py={0.5}>
                Campaigns
              </Link></li>
              <li><Link component={RouterLink} to="/about" color="text.secondary" underline="hover" display="block" py={0.5}>
                About Us
              </Link></li>
              <li><Link component={RouterLink} to="/blog" color="text.secondary" underline="hover" display="block" py={0.5}>
                Blog
              </Link></li>
              <li><Link component={RouterLink} to="/contact" color="text.secondary" underline="hover" display="block" py={0.5}>
                Contact
              </Link></li>
            </Box>
          </Grid>
          
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" gutterBottom>Legal</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <li><Link component={RouterLink} to="/privacy" color="text.secondary" underline="hover" display="block" py={0.5}>
                Privacy Policy
              </Link></li>
              <li><Link component={RouterLink} to="/terms" color="text.secondary" underline="hover" display="block" py={0.5}>
                Terms of Service
              </Link></li>
              <li><Link component={RouterLink} to="/refund" color="text.secondary" underline="hover" display="block" py={0.5}>
                Refund Policy
              </Link></li>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" gutterBottom>Stay Connected</Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Subscribe to our newsletter for the latest updates and campaigns.
            </Typography>
            {/* Add newsletter signup form here */}
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 4 }} />
        
        <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="text.secondary">
            © {currentYear} Donation Platform. All rights reserved.
          </Typography>
          <Box sx={{ mt: { xs: 2, sm: 0 } }}>
            <Link href="#" color="text.secondary" sx={{ mx: 1 }}>
              <i className="fab fa-facebook"></i>
            </Link>
            <Link href="#" color="text.secondary" sx={{ mx: 1 }}>
              <i className="fab fa-twitter"></i>
            </Link>
            <Link href="#" color="text.secondary" sx={{ mx: 1 }}>
              <i className="fab fa-instagram"></i>
            </Link>
            <Link href="#" color="text.secondary" sx={{ mx: 1 }}>
              <i className="fab fa-linkedin"></i>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
