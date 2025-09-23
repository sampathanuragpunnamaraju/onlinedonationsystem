import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiDollarSign, FiClock, FiMapPin, FiHeart } from 'react-icons/fi';

// Sample campaign data
const sampleCampaigns = [
  {
    id: 1,
    title: 'Education for Underprivileged Children',
    description: 'Help us provide quality education to 100 underprivileged children in rural areas. Your donation will fund school supplies, uniforms, and teacher salaries.',
    category: 'Education',
    location: 'Mumbai, India',
    goal: 500000,
    raised: 275000,
    image: 'https://images.unsplash.com/photo-1523050853548-9865b9baf8ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 15,
    donors: 124,
    verified: true
  },
  {
    id: 2,
    title: 'Clean Water Initiative',
    description: 'Support our mission to provide clean drinking water to communities affected by water scarcity. Each donation helps install water purification systems.',
    category: 'Environment',
    location: 'Rajasthan, India',
    goal: 750000,
    raised: 450000,
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 30,
    donors: 89,
    verified: true
  },
  {
    id: 3,
    title: 'Medical Camp for Rural Areas',
    description: 'Fund a medical camp that will provide free healthcare services to 500+ people in remote villages. Your contribution will cover medicines and doctor consultations.',
    category: 'Healthcare',
    location: 'Uttar Pradesh, India',
    goal: 300000,
    raised: 120000,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 45,
    donors: 67,
    verified: false
  },
  {
    id: 4,
    title: 'Animal Shelter Renovation',
    description: 'Help us renovate our animal shelter to provide better care for 200+ rescued animals. The funds will be used for infrastructure and medical care.',
    category: 'Animals',
    location: 'Bangalore, India',
    goal: 1000000,
    raised: 600000,
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 60,
    donors: 210,
    verified: true
  },
  {
    id: 5,
    title: 'Disaster Relief Fund',
    description: 'Support families affected by recent floods in Kerala. Your donation will provide emergency shelter, food, and medical assistance to those in need.',
    category: 'Disaster Relief',
    location: 'Kerala, India',
    goal: 2000000,
    raised: 850000,
    image: 'https://images.unsplash.com/photo-1582211594533-268a4de45a8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 10,
    donors: 342,
    verified: true
  },
  {
    id: 6,
    title: 'Women Empowerment Program',
    description: 'Empower underprivileged women through vocational training and education. Help us provide skills that lead to sustainable livelihoods.',
    category: 'Women Empowerment',
    location: 'Delhi, India',
    goal: 1200000,
    raised: 450000,
    image: 'https://images.unsplash.com/photo-1529333166437-7750a9ddb4c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 25,
    donors: 98,
    verified: true
  },
  {
    id: 7,
    title: 'Green Earth Initiative',
    description: 'Join us in planting 10,000 trees across urban areas to combat air pollution and create green spaces for communities.',
    category: 'Environment',
    location: 'Pune, India',
    goal: 800000,
    raised: 320000,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 50,
    donors: 156,
    verified: true
  },
  {
    id: 8,
    title: 'Digital Education for Rural Youth',
    description: 'Provide tablets and internet access to 500 students in rural schools to bridge the digital divide and enhance learning opportunities.',
    category: 'Education',
    location: 'Bihar, India',
    goal: 1500000,
    raised: 920000,
    image: 'https://images.unsplash.com/photo-1581093057302-7b1d8eeed32a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    daysLeft: 20,
    donors: 203,
    verified: true
  }
];

const Campaigns = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Animals', 'Disaster Relief', 'Women Empowerment'];
  
  const filteredCampaigns = sampleCampaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || campaign.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Support a Cause</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover and support campaigns that are making a difference in people's lives.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Campaigns Grid */}
        {filteredCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCampaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-48">
                  <img
                    className="w-full h-full object-cover"
                    src={campaign.image}
                    alt={campaign.title}
                  />
                  {campaign.verified && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                      <span>Verified</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-lg font-semibold text-white line-clamp-1">{campaign.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <FiMapPin className="mr-1" />
                    <span>{campaign.location}</span>
                    <span className="mx-2">•</span>
                    <FiClock className="mr-1" />
                    <span>{campaign.daysLeft} days left</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Raised: {formatCurrency(campaign.raised)}</span>
                      <span>Goal: {formatCurrency(campaign.goal)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-indigo-600 h-2.5 rounded-full" 
                        style={{ width: `${Math.min(100, (campaign.raised / campaign.goal) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>{Math.round((campaign.raised / campaign.goal) * 100)}% funded</span>
                      <span>{campaign.donors} donors</span>
                    </div>
                  </div>
                  
                  <Link
                    to={`/campaigns/${campaign.id}`}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">No campaigns found</h3>
            <p className="mt-1 text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Campaigns;
