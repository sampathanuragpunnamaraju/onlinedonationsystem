import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

// Mock data function - replace with actual API call
const fetchCampaignDetails = async (id) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock data
  const mockCampaigns = [
    {
      id: '1',
      title: 'Clean Water Initiative',
      organization: 'Water for All',
      category: 'Environment',
      location: 'Rajasthan, India',
      targetAmount: 500000,
      raisedAmount: 325000,
      donors: 1245,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1932&q=80',
      description: 'Help us provide clean drinking water to rural communities in Rajasthan. Many villages in this region still rely on contaminated water sources, leading to waterborne diseases. Your donation will help us install water purification systems and hand pumps in these communities.',
      story: 'In the arid regions of Rajasthan, women and children walk miles every day to fetch water from distant sources, often contaminated. Our initiative aims to change that by providing sustainable water solutions to 10,000 people across 20 villages.',
      updates: [
        { date: '2023-10-15', title: 'First Phase Completed', content: 'Successfully installed 5 water purification systems in the first two villages.' },
        { date: '2023-09-28', title: 'Community Training', content: 'Conducted training sessions on water conservation and maintenance of water systems.' },
      ],
      faqs: [
        { question: 'How will my donation be used?', answer: '90% of your donation goes directly to the field for water system installation, while 10% covers administrative costs.' },
        { question: 'How long will the project last?', answer: 'The project is expected to be completed within 12 months, with ongoing maintenance for 3 years.' },
      ],
      endDate: '2024-12-31',
      isVerified: true,
    },
    // Add more mock campaigns as needed
  ];

  const campaign = mockCampaigns.find(camp => camp.id === id);
  if (!campaign) throw new Error('Campaign not found');
  return campaign;
};

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState(1000);
  const [showDonationForm, setShowDonationForm] = useState(false);
  
  const { data: campaign, isLoading, isError, error } = useQuery({
    queryKey: ['campaign', id],
    queryFn: () => fetchCampaignDetails(id),
  });

  const progressPercentage = campaign ? Math.min(100, (campaign.raisedAmount / campaign.targetAmount) * 100) : 0;

  const handleDonate = (e) => {
    e.preventDefault();
    // In a real app, this would redirect to payment processing
    navigate(`/donate/${id}?amount=${donationAmount}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-red-600">Error loading campaign</h2>
          <p className="mt-2 text-gray-600">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex mb-6" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-green-600">
              <svg className="w-3 h-3 mr-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414Z"/>
              </svg>
              Home
            </Link>
          </li>
          <li>
            <div className="flex items-center">
              <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
              </svg>
              <Link to="/campaigns" className="ml-1 text-sm font-medium text-gray-700 hover:text-green-600 md:ml-2">Campaigns</Link>
            </div>
          </li>
          <li aria-current="page">
            <div className="flex items-center">
              <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
              </svg>
              <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">{campaign?.title || 'Campaign'}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Campaign Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img 
              src={campaign.image} 
              alt={campaign.title}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Campaign Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {campaign.category}
                </span>
                {campaign.isVerified && (
                  <span className="ml-2 inline-flex items-center text-green-500">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <span className="text-sm text-gray-500">
                <svg className="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {campaign.location}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{campaign.title}</h1>
            <p className="text-gray-700 mb-6">{campaign.description}</p>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Raised: ₹{campaign.raisedAmount.toLocaleString()}</span>
                <span>Goal: ₹{campaign.targetAmount.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-green-600 h-2.5 rounded-full" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>{progressPercentage.toFixed(1)}% funded</span>
                <span>{campaign.donors} donors</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">The Story</h3>
              <p className="text-gray-700">{campaign.story}</p>
            </div>
          </div>

          {/* Campaign Updates */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Campaign Updates</h3>
            <div className="space-y-6">
              {campaign.updates.map((update, index) => (
                <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                  <div className="text-sm text-green-600 font-medium">{update.date}</div>
                  <h4 className="text-lg font-semibold text-gray-900">{update.title}</h4>
                  <p className="text-gray-600 mt-1">{update.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {campaign.faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-100 pb-4">
                  <h4 className="font-medium text-gray-900">{faq.question}</h4>
                  <p className="mt-1 text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Make a Donation</h3>
            
            {!showDonationForm ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[500, 1000, 2000, 5000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setDonationAmount(amount)}
                      className={`px-4 py-3 rounded-lg border ${
                        donationAmount === amount 
                          ? 'border-green-500 bg-green-50 text-green-700' 
                          : 'border-gray-300 hover:border-green-500'
                      } font-medium`}
                    >
                      ₹{amount.toLocaleString()}
                    </button>
                  ))}
                </div>
                
                <div>
                  <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-700 mb-1">
                    Or enter a custom amount
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">₹</span>
                    </div>
                    <input
                      type="number"
                      id="custom-amount"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(Number(e.target.value) || 0)}
                      className="focus:ring-green-500 focus:border-green-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md py-3"
                      placeholder="0.00"
                      min="1"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setShowDonationForm(true)}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 font-medium transition-colors"
                >
                  Donate Now
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonate} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Donation Amount
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">₹</span>
                    </div>
                    <input
                      type="number"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(Number(e.target.value) || 0)}
                      className="focus:ring-green-500 focus:border-green-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md py-2"
                      required
                      min="1"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-medium transition-colors"
                  >
                    Proceed to Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDonationForm(false)}
                    className="w-full mt-2 text-center text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 pt-6 border-t border-gray-100">
              <h4 className="font-medium text-gray-900 mb-2">About the Organizer</h4>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                  {campaign.organization.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{campaign.organization}</p>
                  <p className="text-xs text-gray-500">Organizer</p>
                </div>
              </div>
              <button className="mt-4 w-full text-center text-sm text-green-600 hover:text-green-700 font-medium">
                Contact Organizer
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <h4 className="font-medium text-gray-900 mb-3">Share this campaign</h4>
              <div className="flex space-x-3">
                {['Facebook', 'Twitter', 'LinkedIn', 'WhatsApp'].map((social) => (
                  <button
                    key={social}
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                    aria-label={`Share on ${social}`}
                  >
                    <span className="sr-only">{social}</span>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.563V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </button>
                ))}
                <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
