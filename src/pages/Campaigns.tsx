import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  LinearProgress,
  Pagination,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Search as SearchIcon, FilterList as FilterIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';

// Mock data - replace with API call
const mockCampaigns = [
  {
    id: 1,
    title: 'Education for Underprivileged Children',
    description: 'Help us provide quality education to 1000 children in rural areas.',
    image: '/images/campaigns/education.jpg',
    raised: 12500,
    goal: 50000,
    category: 'Education',
    status: 'active',
    donors: 234,
  },
  {
    id: 2,
    title: 'Clean Water Initiative',
    description: 'Providing clean drinking water to communities in need.',
    image: '/images/campaigns/water.jpg',
    raised: 32000,
    goal: 75000,
    category: 'Environment',
    status: 'active',
    donors: 189,
  },
  {
    id: 3,
    title: 'Medical Aid for COVID Relief',
    description: 'Support hospitals with essential medical supplies during the pandemic.',
    image: '/images/campaigns/medical.jpg',
    raised: 87500,
    goal: 100000,
    category: 'Health',
    status: 'active',
    donors: 456,
  },
  // Add more mock campaigns as needed
];

const categories = [
  'All',
  'Education',
  'Health',
  'Environment',
  'Poverty',
  'Animals',
  'Disaster Relief',
];

const Campaigns: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const filteredCampaigns = mockCampaigns.filter(
    (campaign) =>
      (campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategory === 'All' || campaign.category === selectedCategory)
  );

  const pageCount = Math.ceil(filteredCampaigns.length / itemsPerPage);
  const paginatedCampaigns = filteredCampaigns.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h1" gutterBottom>
          Support a Cause You Care About
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Discover and donate to campaigns that are making a difference
        </Typography>
      </Box>

      {/* Search and Filter */}
      <Box mb={6}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display="flex" alignItems="center" flexWrap="wrap" gap={1}>
              <FilterIcon sx={{ color: 'text.secondary', mr: 1 }} />
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  color={selectedCategory === category ? 'primary' : 'default'}
                  variant={selectedCategory === category ? 'filled' : 'outlined'}
                  sx={{ mb: 1 }}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Campaigns Grid */}
      {filteredCampaigns.length > 0 ? (
        <>
          <Grid container spacing={4}>
            {paginatedCampaigns.map((campaign) => (
              <Grid item xs={12} sm={6} md={4} key={campaign.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: theme.shadows[8],
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="180"
                    image={campaign.image}
                    alt={campaign.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Chip
                      label={campaign.category}
                      color="primary"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                    <Typography variant="h6" component="h2" gutterBottom>
                      {campaign.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {campaign.description}
                    </Typography>
                    <Box mt={2}>
                      <Box display="flex" justifyContent="space-between" mb={1}>
                        <Typography variant="subtitle2">
                          ${campaign.raised.toLocaleString()} raised
                        </Typography>
                        <Typography variant="subtitle2">
                          {Math.round((campaign.raised / campaign.goal) * 100)}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min((campaign.raised / campaign.goal) * 100, 100)}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                      <Box display="flex" justifyContent="space-between" mt={1}>
                        <Typography variant="caption" color="text.secondary">
                          Goal: ${campaign.goal.toLocaleString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {campaign.donors} donors
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                  <Box p={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      component={Link}
                      to={`/donate/${campaign.id}`}
                    >
                      Donate Now
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {pageCount > 1 && (
            <Box display="flex" justifyContent="center" mt={6}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={handlePageChange}
                color="primary"
                size={isMobile ? 'small' : 'medium'}
              />
            </Box>
          )}
        </>
      ) : (
        <Box textAlign="center" py={8}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No campaigns found matching your criteria
          </Typography>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
            sx={{ mt: 2 }}
          >
            Clear filters
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Campaigns;
