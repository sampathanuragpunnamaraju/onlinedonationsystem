import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About EcoWanderAI</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering sustainable travel through AI-powered itineraries and eco-friendly tourism.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            At EcoWanderAI, we're committed to making sustainable travel accessible to everyone. 
            Our platform uses advanced AI to create personalized travel itineraries that minimize 
            environmental impact while maximizing your experience.
          </p>
          <p className="text-gray-600">
            We partner with eco-friendly accommodations, local businesses, and conservation 
            projects to ensure that tourism benefits both travelers and host communities.
          </p>
        </div>
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img 
            src="/images/about-1.jpg" 
            alt="Sustainable travel" 
            className="w-full h-80 object-cover"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="text-green-600 text-4xl mb-4">🌱</div>
          <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
          <p className="text-gray-600">
            We prioritize accommodations and activities with verified sustainability practices.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="text-blue-600 text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
          <p className="text-gray-600">
            Our advanced algorithms create personalized itineraries based on your preferences.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="text-yellow-600 text-4xl mb-4">🌍</div>
          <h3 className="text-xl font-semibold mb-2">Community First</h3>
          <p className="text-gray-600">
            Supporting local economies and preserving cultural heritage through responsible tourism.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">Our Impact</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-green-600">10K+</div>
            <p className="text-gray-600">Travelers</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">500+</div>
            <p className="text-gray-600">Eco Partners</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">50+</div>
            <p className="text-gray-600">Destinations</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">1M+</div>
            <p className="text-gray-600">CO₂ Offset (kg)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
