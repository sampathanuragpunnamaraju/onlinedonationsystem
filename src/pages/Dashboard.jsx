import { useState, useEffect } from 'react';
import { FiDollarSign, FiHeart, FiUsers, FiTrendingUp, FiClock, FiCalendar, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

// Mock data for dashboard
const dashboardStats = {
  totalDonations: 12500,
  totalCampaigns: 8,
  totalImpact: 156,
  recentActivity: [
    { 
      id: 1, 
      type: 'donation', 
      amount: 2500, 
      campaign: 'Education for All', 
      date: '2023-06-15T10:30:00',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    { 
      id: 2, 
      type: 'campaign', 
      title: 'Clean Water Initiative', 
      status: 'active', 
      date: '2023-06-14T15:45:00',
      image: 'https://images.unsplash.com/photo-1509310202330-aec4e06506ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    { 
      id: 3, 
      type: 'donation', 
      amount: 5000, 
      campaign: 'COVID-19 Relief', 
      date: '2023-06-10T09:15:00',
      image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
  ],
  upcomingEvents: [
    { 
      id: 1, 
      title: 'Charity Gala 2023', 
      date: '2023-07-20T18:00:00', 
      location: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    { 
      id: 2, 
      title: 'Volunteer Training', 
      date: '2023-07-05T14:00:00', 
      location: 'Online',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80'
    },
  ],
  featuredCampaigns: [
    {
      id: 1,
      title: 'Education for All',
      description: 'Help underprivileged children access quality education',
      raised: 12500,
      goal: 50000,
      donors: 243,
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
      id: 2,
      title: 'Clean Water Initiative',
      description: 'Provide clean drinking water to rural communities',
      raised: 45000,
      goal: 100000,
      donors: 589,
      image: 'https://images.unsplash.com/photo-1509310202330-aec4e06506ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    }
  ]
};

const Dashboard = () => {
  const [stats, setStats] = useState(dashboardStats);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, fetch data from API
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover opacity-20"
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="People helping each other"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Welcome Back!
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-blue-100">
            Your generosity is making a difference. Here's what's happening with your impact.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/campaigns"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50 md:py-4 md:text-lg md:px-8 transition-colors duration-200"
            >
              Explore Campaigns <FiArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="text-sm text-gray-500">
            Last updated: {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Total Donations */}
          <div className="bg-white overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-3 shadow-md">
                  <FiDollarSign className="h-7 w-7 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total Donations</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-bold text-gray-900">
                        ₹{stats.totalDonations.toLocaleString()}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <span>+12%</span>
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
              <div className="mt-4">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" 
                    style={{ width: '75%' }}
                  ></div>
                </div>
                <p className="mt-1 text-xs text-gray-500 text-right">75% of monthly goal</p>
              </div>
            </div>
          </div>

          {/* Active Campaigns */}
          <div className="bg-white overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-3 shadow-md">
                  <FiTrendingUp className="h-7 w-7 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Active Campaigns</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-bold text-gray-900">
                        {stats.totalCampaigns}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <span>+3 this month</span>
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                  <span>All campaigns are on track</span>
                </div>
              </div>
            </div>
          </div>

          {/* Total Impact */}
          <div className="bg-white overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-3 shadow-md">
                  <FiUsers className="h-7 w-7 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Lives Impacted</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-bold text-gray-900">
                        {stats.totalImpact}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <span>+24 this week</span>
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center">
                  <span className="text-sm text-gray-500">
                    <span className="font-medium text-yellow-600">42% children</span>, 
                    <span className="font-medium text-yellow-700"> 35% women</span>, 
                    <span className="font-medium text-yellow-800"> 23% elderly</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Donations */}
          <div className="bg-white overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-3 shadow-md">
                  <FiHeart className="h-7 w-7 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Recent Donations</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-bold text-gray-900">
                        {stats.recentActivity.filter(a => a.type === 'donation').length}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <span>+2 today</span>
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <img
                      key={i}
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                      src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i * 10}.jpg`}
                      alt="Donor"
                    />
                  ))}
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 text-purple-800 text-xs font-medium">
                    +12
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Campaigns */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Featured Campaigns</h2>
            <Link to="/campaigns" className="text-sm font-medium text-blue-600 hover:text-blue-800">
              View all campaigns <FiArrowRight className="inline ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {stats.featuredCampaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="relative h-48">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white">{campaign.title}</h3>
                    <p className="text-blue-100 text-sm line-clamp-1">{campaign.description}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>Raised: ₹{campaign.raised.toLocaleString()}</span>
                    <span>Goal: ₹{campaign.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" 
                      style={{ width: `${Math.min(100, (campaign.raised / campaign.goal) * 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{campaign.donors} donors</span>
                    <Link 
                      to={`/campaigns/${campaign.id}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      Donate Now <FiArrowRight className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity and Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Recent Activity */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
            <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">
                Recent Activity
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Live Updates
              </span>
            </div>
            <div className="overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {stats.recentActivity.map((activity) => (
                  <li key={activity.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <div className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 h-12 w-12 rounded-lg overflow-hidden">
                          <img 
                            src={activity.image} 
                            alt={activity.type === 'donation' ? activity.campaign : activity.title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1503676260728-1c00da094a80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1422&q=80';
                            }}
                          />
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">
                              {activity.type === 'donation' 
                                ? `Donated ₹${activity.amount.toLocaleString()} to ${activity.campaign}`
                                : `Campaign "${activity.title}" is now ${activity.status}`}
                            </p>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 ml-2">
                              <FiCheckCircle className="mr-1 h-3 w-3" />
                              {activity.type === 'donation' ? 'Donation' : 'Update'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 flex items-center mt-1">
                            <FiClock className="mr-1.5 h-4 w-4" />
                            {formatDate(activity.date)}
                          </p>
                          {activity.type === 'donation' && (
                            <div className="mt-2">
                              <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600" style={{ width: '65%' }}></div>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                Your donation is helping {Math.floor(Math.random() * 10) + 5} people
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="px-6 py-3 bg-gray-50 text-center border-t border-gray-100">
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  View all activity <FiArrowRight className="inline ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
            <div className="px-6 py-5 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">
                Upcoming Events
              </h3>
              <p className="mt-1 text-sm text-gray-500">Join us in making a difference</p>
            </div>
            <div className="overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {stats.upcomingEvents.map((event) => (
                  <li key={event.id} className="group hover:bg-gray-50 transition-colors duration-150">
                    <a href="#" className="block">
                      <div className="px-6 py-4">
                        <div className="flex">
                          <div className="flex-shrink-0 h-16 w-16 rounded-lg overflow-hidden bg-gray-100">
                            <img 
                              src={event.image} 
                              alt={event.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="ml-4 flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600">
                                {event.title}
                              </h4>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                {event.location === 'Online' ? 'Virtual' : 'In-Person'}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center text-sm text-gray-500">
                              <FiCalendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                              {formatDate(event.date)}
                            </div>
                            <div className="mt-1 flex items-center text-sm text-gray-500">
                              <svg className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                              {event.location}
                            </div>
                            <div className="mt-2">
                              <div className="flex -space-x-1 overflow-hidden">
                                {[1, 2, 3, 4].map((i) => (
                                  <img
                                    key={i}
                                    className="inline-block h-6 w-6 rounded-full ring-2 ring-white"
                                    src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i * 5}.jpg`}
                                    alt=""
                                  />
                                ))}
                                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-gray-600 text-xs font-medium">
                                  +{Math.floor(Math.random() * 10) + 5}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-gray-500">
                                {Math.floor(Math.random() * 20) + 5} people are going
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="px-6 py-3 bg-gray-50 text-center border-t border-gray-100">
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  View all events <FiArrowRight className="inline ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-0 lg:flex-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to make a difference?
              </h2>
              <p className="mt-3 max-w-3xl text-lg leading-6 text-blue-100">
                Join thousands of donors who are changing lives every day. Your contribution matters.
              </p>
            </div>
            <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
              <div className="inline-flex rounded-md shadow">
                <Link
                  to="/campaigns/new"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50"
                >
                  Start a Campaign
                </Link>
              </div>
              <div className="ml-3 inline-flex rounded-md shadow">
                <Link
                  to="/campaigns"
                  className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-500 bg-opacity-60 hover:bg-opacity-70"
                >
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
