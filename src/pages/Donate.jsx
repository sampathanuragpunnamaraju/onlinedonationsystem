import { useState } from 'react';

export default function Donate() {
  const [amount, setAmount] = useState('');
  const [campaign, setCampaign] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [message, setMessage] = useState('');

  const campaigns = [
    { id: '1', name: 'Education for All' },
    { id: '2', name: 'Healthcare Initiative' },
    { id: '3', name: 'Disaster Relief' },
    { id: '4', name: 'Animal Welfare' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Handle donation submission
    console.log({ amount, campaign, name, email, isAnonymous, message });
    // Reset form
    setAmount('');
    setCampaign('');
    setName('');
    setEmail('');
    setMessage('');
  };

  const presetAmounts = [100, 500, 1000, 2000, 5000];

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
          <p className="mt-1 text-sm text-gray-500">
            Your contribution will help us make a difference. Every donation counts!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6">
          {/* Campaign Selection */}
          <div className="mb-6">
            <label htmlFor="campaign" className="block text-sm font-medium text-gray-700 mb-2">
              Select Campaign (Optional)
            </label>
            <select
              id="campaign"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">General Donation</option>
              {campaigns.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Donation Amount */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Donation Amount (₹)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset.toString())}
                  className={`px-4 py-2 border rounded-md text-center font-medium ${
                    amount === preset.toString()
                      ? 'bg-blue-100 border-blue-500 text-blue-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  ₹{preset}
                </button>
              ))}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">₹</span>
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Other amount"
                  className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  min="1"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Donor Information */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Your Information</h3>
            <div className="flex items-center mb-4">
              <input
                id="anonymous"
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="anonymous" className="ml-2 block text-sm text-gray-700">
                Make this donation anonymously
              </label>
            </div>

            {!isAnonymous && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={!isAnonymous}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required={!isAnonymous}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Message */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Leave a message (Optional)
            </label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Share why you're supporting this cause..."
            />
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Donate Now
            </button>
          </div>

          {/* Security Info */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>Your donation is secure and encrypted.</p>
            <p>We use industry-standard encryption to protect your information.</p>
          </div>
        </form>
      </div>
    </div>
  );
}
