import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiCalendar, FiMapPin, FiCheckCircle, FiFilter } from 'react-icons/fi';

// Mock data for campaigns with high-quality, relevant images
const mockCampaigns = [
  {
    id: 1,
    title: 'Education for All',
    description: 'Help us provide quality education to underprivileged children in rural areas.',
    organization: 'Teach for India',
    category: 'Education',
    location: 'Mumbai, India',
    raised: 12500,
    goal: 50000,
    donors: 243,
    daysLeft: 15,
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    verified: true
  },
  {
    id: 2,
    title: 'Clean Water Initiative',
    description: 'Providing clean drinking water to communities in need across India.',
    organization: 'Water.org',
    category: 'Environment',
    location: 'Rajasthan, India',
    raised: 45000,
    goal: 100000,
    donors: 589,
    daysLeft: 30,
    image: 'https://images.unsplash.com/photo-1509310202330-aec4e06506ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    verified: true
  },
  {
    id: 3,
    title: 'COVID-19 Relief Fund',
    description: 'Supporting frontline workers and affected families during the pandemic.',
    organization: 'Indian Red Cross',
    category: 'Healthcare',
    location: 'Delhi, India',
    raised: 178000,
    goal: 250000,
    donors: 1245,
    daysLeft: 5,
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    verified: true
  },
  {
    id: 4,
    title: 'Women Empowerment',
    description: 'Providing skill development and employment opportunities for underprivileged women.',
    organization: 'Sakhi Foundation',
    category: 'Women',
    location: 'Kolkata, India',
    raised: 32000,
    goal: 75000,
    donors: 412,
    daysLeft: 22,
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    verified: true
  },
  {
    id: 5,
    title: 'Animal Rescue & Care',
    description: 'Rescuing and rehabilitating stray and injured animals in urban areas.',
    organization: 'Paws & Claws',
    category: 'Animal Welfare',
    location: 'Bangalore, India',
    raised: 28000,
    goal: 60000,
    donors: 356,
    daysLeft: 18,
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
    verified: true
  },
  {
    id: 6,
    title: 'Plant a Tree Initiative',
    description: 'Planting trees to combat climate change and restore ecosystems.',
    organization: 'Green Earth Foundation',
    category: 'Environment',
    location: 'Pune, India',
    raised: 65000,
    goal: 100000,
    donors: 721,
    daysLeft: 12,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    verified: true
  }
];

const CampaignsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    sortBy: 'featured'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Extract unique categories and locations from mock data
  const categories = [...new Set(mockCampaigns.map(campaign => campaign.category))];
  const locations = [...new Set(mockCampaigns.map(campaign => campaign.location.split(', ')[0]))];
  
  // Filter campaigns based on search and filters
  const filteredCampaigns = mockCampaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !filters.category || campaign.category === filters.category;
    const matchesLocation = !filters.location || campaign.location.includes(filters.location);
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-16 bg-white rounded-lg shadow"></div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-4 space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-200 rounded w-4/6"></div>
                    <div className="h-10 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Sort campaigns based on selected sort option
  const sortedCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (filters.sortBy) {
      case 'newest':
        return b.id - a.id; // Assuming higher IDs are newer
      case 'ending':
        return a.daysLeft - b.daysLeft;
      case 'most_funded':
        return (b.raised / b.goal) - (a.raised / a.goal);
      case 'featured':
      default:
        return 0; // Keep original order for featured
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
            alt="Community helping hands"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-800 bg-opacity-60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl font-bold text-white mb-4">Support Amazing Campaigns</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl">Discover and contribute to causes that matter to you. Your support can make a real difference.</p>
          
          {/* Search Bar */}
          <div className="w-full max-w-2xl">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white bg-opacity-90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700 focus:bg-white focus:border-white sm:text-sm"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:px-10 transition-colors duration-200"
              onClick={() => {}}
            >
              Search
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-sm font-medium text-gray-700">
              {sortedCampaigns.length} {sortedCampaigns.length === 1 ? 'campaign' : 'campaigns'} found
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <select
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              
              <select
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filters.sortBy}
                onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="ending">Ending Soon</option>
                <option value="most_funded">Most Funded</option>
              </select>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <FiFilter className="mr-2 h-4 w-4" />
                {showFilters ? 'Hide Filters' : 'Filters'}
              </button>
            </div>
          </div>
          
          {/* Additional Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Additional Filters</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Funding Status</label>
                  <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                    <option>All</option>
                    <option>Fully Funded</option>
                    <option>Almost There</option>
                    <option>Just Started</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time Left</label>
                  <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                    <option>Any Time</option>
                    <option>Ending Soon (Less than 7 days)</option>
                    <option>Ending in 30 days</option>
                    <option>Just Launched</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center">
                    <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                    <span className="ml-2 text-sm text-gray-700">Verified campaigns only</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Campaigns Grid */}
        {sortedCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedCampaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1503676260728-1c00da094a80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1422&q=80';
                    }}
                  />
                  {campaign.verified && (
                    <div className="absolute top-2 right-2 bg-white bg-opacity-90 rounded-full p-1.5 shadow-sm" title="Verified Campaign">
                      <FiCheckCircle className="h-4 w-4 text-blue-500" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-20">
                    <div className="absolute bottom-2 left-3 right-3">
                      <div className="text-white text-xs font-medium mb-1">
                        Raised ₹{(campaign.raised).toLocaleString()} of ₹{(campaign.goal).toLocaleString()}
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-2 mb-1">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" 
                          style={{ width: `${Math.min(100, (campaign.raised / campaign.goal) * 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-white text-xs">
                        <span>{Math.round((campaign.raised / campaign.goal) * 100)}% funded</span>
                        <span>{campaign.donors} donors</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {campaign.category}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <FiCalendar className="mr-1 h-4 w-4" />
                      <span>{campaign.daysLeft} days left</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 h-14">{campaign.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-12">{campaign.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <FiMapPin className="mr-1 h-4 w-4" />
                      <span className="truncate max-w-[120px]" title={campaign.location}>{campaign.location}</span>
                    </div>
                    <div className="text-sm font-medium text-blue-600">
                      by {campaign.organization}
                    </div>
                  </div>
                  
                  <Link
                    to={`/campaigns/${campaign.id}`}
                    className="block w-full text-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="mx-auto h-24 w-24 text-gray-300 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No campaigns found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">We couldn't find any campaigns matching your search. Try adjusting your filters or search term.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  category: '',
                  location: '',
                  sortBy: 'featured',
                });
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignsPage;
