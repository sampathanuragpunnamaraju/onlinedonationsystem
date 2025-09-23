import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiFilter, FiHeart, FiDollarSign, FiMapPin } from 'react-icons/fi';

// Mock data for organizations
const mockOrganizations = [
  {
    id: 1,
    name: 'Save the Children',
    description: 'Providing education and healthcare to underprivileged children',
    category: 'Education',
    location: 'Mumbai, India',
    raised: 25000,
    goal: 100000,
    image: 'https://source.unsplash.com/random/400x300/?charity,children',
    verified: true
  },
  {
    id: 2,
    name: 'Green Earth Foundation',
    description: 'Working towards environmental conservation and sustainability',
    category: 'Environment',
    location: 'Bangalore, India',
    raised: 75000,
    goal: 150000,
    image: 'https://source.unsplash.com/random/400x300/?environment,green',
    verified: true
  },
  {
    id: 3,
    name: 'Health for All',
    description: 'Providing healthcare services in rural areas',
    category: 'Healthcare',
    location: 'Delhi, India',
    raised: 50000,
    goal: 200000,
    image: 'https://source.unsplash.com/random/400x300/?healthcare,doctor',
    verified: false
  },
];

const DonationPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    verifiedOnly: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Poverty', 'Disaster Relief'];
  const locations = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'];

  const filteredOrgs = mockOrganizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !filters.category || org.category === filters.category;
    const matchesLocation = !filters.location || org.location.includes(filters.location);
    const matchesVerified = !filters.verifiedOnly || org.verified;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesVerified;
  });

  const handleDonate = (orgId) => {
    navigate(`/donate/${orgId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Make a Difference Today</h1>
          <p className="text-xl mb-8">Support causes you care about and help create positive change</p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 sm:text-sm"
                placeholder="Search for organizations or causes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1.5 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FiFilter className="inline mr-1" />
                Filters
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 bg-white rounded-lg shadow-lg p-4 text-left">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Filter Organizations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                      value={filters.category}
                      onChange={(e) => setFilters({...filters, category: e.target.value})}
                    >
                      <option value="">All Categories</option>
                      {categories.map(category => (
                        <option key={category} value={category === 'All' ? '' : category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <select
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                      value={filters.location}
                      onChange={(e) => setFilters({...filters, location: e.target.value})}
                    >
                      <option value="">All Locations</option>
                      {locations.map(location => (
                        <option key={location} value={location === 'All' ? '' : location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <div className="flex items-center">
                      <input
                        id="verified-only"
                        name="verified-only"
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        checked={filters.verifiedOnly}
                        onChange={(e) => setFilters({...filters, verifiedOnly: e.target.checked})}
                      />
                      <label htmlFor="verified-only" className="ml-2 block text-sm text-gray-700">
                        Verified organizations only
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredOrgs.length} {filteredOrgs.length === 1 ? 'Organization' : 'Organizations'} Found
          </h2>
          <div className="flex items-center">
            <span className="text-sm text-gray-500 mr-2">Sort by:</span>
            <select className="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
              <option>Most Popular</option>
              <option>Newest</option>
              <option>Most Funded</option>
            </select>
          </div>
        </div>

        {/* Organization Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrgs.map((org) => (
            <div key={org.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={org.image} 
                  alt={org.name}
                  className="w-full h-48 object-cover"
                />
                {org.verified && (
                  <span className="absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-900">{org.name}</h3>
                  <button className="text-gray-400 hover:text-red-500">
                    <FiHeart className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-600">{org.description}</p>
                
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <FiMapPin className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                  {org.location}
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Raised: ${org.raised.toLocaleString()}</span>
                    <span>Goal: ${org.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full" 
                      style={{ width: `${Math.min(100, (org.raised / org.goal) * 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDonate(org.id)}
                  className="mt-6 w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <FiDollarSign className="mr-2 h-4 w-4" />
                  Donate Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredOrgs.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No organizations found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonationPage;
