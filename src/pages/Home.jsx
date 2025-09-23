import { Link } from 'react-router-dom';
import { FiSearch, FiHeart, FiDollarSign, FiUsers, FiCheckCircle } from 'react-icons/fi';

const Home = () => {
  // Mock data for featured campaigns
  const featuredCampaigns = [
    {
      id: 1,
      title: 'Education for All',
      description: 'Help provide education to underprivileged children in rural areas.',
      progress: 75,
      raised: 7500,
      goal: 10000,
      donors: 124,
      image: 'https://images.unsplash.com/photo-1523050853548-ae449b384fe8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    {
      id: 2,
      title: 'Clean Water Initiative',
      description: 'Bringing clean and safe drinking water to communities in need.',
      progress: 45,
      raised: 4500,
      goal: 10000,
      donors: 89,
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
    {
      id: 3,
      title: 'Animal Shelter Support',
      description: 'Help us provide shelter and care for abandoned animals.',
      progress: 60,
      raised: 3000,
      goal: 5000,
      donors: 67,
      image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    },
  ];

  // Categories
  const categories = [
    { name: 'Education', icon: '🎓', count: 12 },
    { name: 'Health', icon: '🏥', count: 8 },
    { name: 'Environment', icon: '🌱', count: 15 },
    { name: 'Animals', icon: '🐾', count: 10 },
    { name: 'Community', icon: '👨‍👩‍👧‍👦', count: 7 },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-indigo-700">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-20"
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
            alt="People helping others"
          />
          <div className="absolute inset-0 bg-indigo-800 mix-blend-multiply" aria-hidden="true" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Make a Difference Today
          </h1>
          <p className="mt-6 text-xl text-indigo-100 max-w-3xl">
            Join thousands of people helping to make the world a better place through acts of kindness and generosity.
          </p>
          <div className="mt-10">
            <div className="max-w-xl
             bg-white rounded-lg p-1 flex">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 sm:text-sm"
                  placeholder="Search for causes you care about..."
                />
              </div>
              <button className="ml-3 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">How It Works</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Start making an impact in 3 simple steps
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                    1
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Find a cause</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Browse through our verified campaigns and find a cause that resonates with you.
                  </p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                    2
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Donate</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Make a secure donation using our trusted payment partners.
                  </p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                    3
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Track Impact</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Receive updates on how your contribution is making a difference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Campaigns */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-10">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Featured Campaigns</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Help us make a difference
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Support these urgent causes and help create positive change in communities around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCampaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={campaign.image}
                    alt={campaign.title}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">{campaign.title}</h3>
                    <button className="text-gray-400 hover:text-red-500">
                      <FiHeart className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="mt-2 text-gray-600 text-sm">{campaign.description}</p>
                  
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Raised: ${campaign.raised.toLocaleString()}</span>
                      <span>{campaign.progress}%</span>
                    </div>
                    <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${campaign.progress}%` }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-gray-500">
                      <span>Goal: ${campaign.goal.toLocaleString()}</span>
                      <span>{campaign.donors} donors</span>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Link
                      to={`/campaigns/${campaign.id}`}
                      className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Donate Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/campaigns"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              View All Campaigns
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-10">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Categories</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Find causes you care about
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
            {categories.map((category) => (
              <div
                key={category.name}
                className="col-span-1 flex flex-col text-center bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer border border-gray-100"
              >
                <div className="flex-shrink-0 mx-auto text-4xl">
                  {category.icon}
                </div>
                <h3 className="mt-4 text-gray-900 text-sm font-medium">{category.name}</h3>
                <p className="mt-1 text-gray-500 text-sm">{category.count} campaigns</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to make a difference?</span>
            <span className="block">Start your own campaign today.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-indigo-200">
            Join thousands of people who are creating positive change in their communities.
          </p>
          <Link
            to="/campaigns/new"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto"
          >
            Start a Campaign
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
