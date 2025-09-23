import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCreditCard, FiUser, FiMail, FiMessageSquare } from 'react-icons/fi';

// Mock function to fetch campaign/organization details
const fetchDonationDetails = async (id) => {
  // In a real app, this would be an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData = {
        1: {
          id: 1,
          title: 'Education for All',
          organization: 'Teach for India',
          description: 'Help us provide quality education to underprivileged children in rural areas.',
          image: 'https://source.unsplash.com/random/800x450/?education,school',
          raised: 12500,
          goal: 50000,
          donors: 243
        },
        2: {
          id: 2,
          title: 'Clean Water Initiative',
          organization: 'Water.org',
          description: 'Providing clean drinking water to communities in need across India.',
          image: 'https://source.unsplash.com/random/800x450/?water,charity',
          raised: 45000,
          goal: 100000,
          donors: 589
        },
        3: {
          id: 3,
          title: 'COVID-19 Relief Fund',
          organization: 'Indian Red Cross',
          description: 'Supporting frontline workers and affected families during the pandemic.',
          image: 'https://source.unsplash.com/random/800x450/?medical,help',
          raised: 178000,
          goal: 250000,
          donors: 1245
        }
      };
      resolve(mockData[id] || null);
    }, 500);
  });
};

const DonateForm = () => {
  const { orgId } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('onetime');
  const [formData, setFormData] = useState({
    amount: '',
    name: '',
    email: '',
    message: '',
    isAnonymous: false,
    paymentMethod: 'credit_card',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [step, setStep] = useState(1);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await fetchDonationDetails(parseInt(orgId));
        if (data) {
          setDetails(data);
        } else {
          // Redirect if the campaign/organization is not found
          navigate('/donate');
        }
      } catch (error) {
        console.error('Error loading donation details:', error);
        navigate('/donate');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [orgId, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // In a real app, this would process the payment
      console.log('Processing donation:', { ...formData, orgId });
      // Show success message and redirect
      navigate('/donation/success');
    }
  };

  const suggestedAmounts = [500, 1000, 2000, 5000];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!details) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <FiArrowLeft className="mr-2" /> Back to Campaign
        </button>

        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h1 className="text-2xl font-semibold text-gray-900">
              Donate to {details.title}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Organized by {details.organization}
            </p>
          </div>

          <div className="px-4 py-5 sm:p-6">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Left Column - Campaign Info */}
              <div className="md:w-1/3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <img
                    src={details.image}
                    alt={details.title}
                    className="w-full h-40 object-cover rounded-md mb-4"
                  />
                  <h3 className="font-medium text-gray-900">{details.title}</h3>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                    {details.description}
                  </p>
                  
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Raised: ₹{details.raised.toLocaleString()}</span>
                      <span>Goal: ₹{details.goal.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${Math.min(100, (details.raised / details.goal) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      {details.donors.toLocaleString()} donors
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Donation Form */}
              <div className="md:w-2/3">
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex space-x-8">
                    <button
                      onClick={() => setActiveTab('onetime')}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'onetime'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      One-time Donation
                    </button>
                    <button
                      onClick={() => setActiveTab('monthly')}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'monthly'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Monthly Donation
                    </button>
                  </nav>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {step === 1 ? (
                    <>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                          Select an amount (₹)
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                          {suggestedAmounts.map((amount) => (
                            <button
                              key={amount}
                              type="button"
                              onClick={() => setFormData({ ...formData, amount: amount.toString() })}
                              className={`py-3 px-4 border rounded-md text-center text-sm font-medium ${
                                formData.amount === amount.toString()
                                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                              }`}
                            >
                              ₹{amount.toLocaleString()}
                            </button>
                          ))}
                        </div>
                        <div className="mt-2">
                          <label htmlFor="custom-amount" className="sr-only">
                            Or enter a custom amount
                          </label>
                          <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <span className="text-gray-500 sm:text-sm">₹</span>
                            </div>
                            <input
                              type="number"
                              name="amount"
                              id="custom-amount"
                              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                              placeholder="0.00"
                              value={formData.amount}
                              onChange={handleChange}
                              min="1"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                          Your Information
                        </h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                          <div className="sm:col-span-3">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                              Full Name
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FiUser className="h-5 w-5 text-gray-400" />
                              </div>
                              <input
                                type="text"
                                name="name"
                                id="name"
                                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                                value={formData.name}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          </div>

                          <div className="sm:col-span-3">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                              Email
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FiMail className="h-5 w-5 text-gray-400" />
                              </div>
                              <input
                                type="email"
                                name="email"
                                id="email"
                                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                                value={formData.email}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          </div>

                          <div className="sm:col-span-6">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                              Message (Optional)
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                              <div className="absolute top-3 left-3">
                                <FiMessageSquare className="h-5 w-5 text-gray-400" />
                              </div>
                              <textarea
                                name="message"
                                id="message"
                                rows={3}
                                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                                value={formData.message}
                                onChange={handleChange}
                              />
                            </div>
                          </div>

                          <div className="sm:col-span-6">
                            <div className="flex items-start">
                              <div className="flex items-center h-5">
                                <input
                                  id="isAnonymous"
                                  name="isAnonymous"
                                  type="checkbox"
                                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                                  checked={formData.isAnonymous}
                                  onChange={handleChange}
                                />
                              </div>
                              <div className="ml-3 text-sm">
                                <label htmlFor="isAnonymous" className="font-medium text-gray-700">
                                  Donate Anonymously
                                </label>
                                <p className="text-gray-500">
                                  Your name will not be displayed publicly.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-6">
                      <div className="bg-blue-50 p-4 rounded-md">
                        <h3 className="text-lg font-medium text-blue-800">Donation Summary</h3>
                        <div className="mt-2 text-sm text-blue-700">
                          <p>Amount: ₹{parseInt(formData.amount).toLocaleString()}</p>
                          <p>Recipient: {details.title}</p>
                          <p>Payment Method: {formData.paymentMethod === 'credit_card' ? 'Credit/Debit Card' : 'Other'}</p>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                          Payment Information
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">
                              Card Number
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FiCreditCard className="h-5 w-5 text-gray-400" />
                              </div>
                              <input
                                type="text"
                                name="cardNumber"
                                id="cardNumber"
                                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                                placeholder="0000 0000 0000 0000"
                                value={formData.cardNumber}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">
                                Expiry Date
                              </label>
                              <input
                                type="text"
                                name="expiryDate"
                                id="expiryDate"
                                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                placeholder="MM/YY"
                                value={formData.expiryDate}
                                onChange={handleChange}
                                required
                              />
                            </div>
                            <div>
                              <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">
                                CVV
                              </label>
                              <input
                                type="text"
                                name="cvv"
                                id="cvv"
                                className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                placeholder="123"
                                value={formData.cvv}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-5">
                    <div className="flex justify-between">
                      {step === 1 ? (
                        <button
                          type="button"
                          onClick={() => navigate(-1)}
                          className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          Cancel
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-500"
                        >
                          <FiArrowLeft className="mr-1" /> Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        {step === 1 ? 'Continue to Payment' : 'Complete Donation'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Your donation is secure and encrypted. We use industry-standard security to protect your personal information.</p>
        </div>
      </div>
    </div>
  );
};

export default DonateForm;
