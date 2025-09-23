import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const NewNavbar = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  
  const isAuthenticated = auth?.isAuthenticated || false;
  const user = auth?.user || null;
  const logout = auth?.logout || (() => {});

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-blue-600">DonationApp</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/donate"
                className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Donate
              </Link>
              <Link
                to="/about"
                className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            {isAuthenticated ? (
              <div className="ml-3 relative">
                <div>
                  <button
                    type="button"
                    className="bg-white rounded-full flex text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    id="user-menu"
                    aria-expanded="false"
                    aria-haspopup="true"
                  >
                    <span className="sr-only">Open user menu</span>
                    <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                  </button>
                </div>
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none" role="menu" aria-orientation="vertical" aria-labelledby="user-menu">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Your Profile</Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    role="menuitem"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                {/* Login Dropdown */}
                <div className="relative group" style={{ zIndex: 1000 }}>
                  <button 
                    className="text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-md text-sm font-medium flex items-center relative z-10"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    Log in
                    <svg 
                      className="ml-1 w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div 
                    className="absolute left-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-0 group-hover:translate-y-1"
                    style={{ zIndex: 1000 }}
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <div className="py-1">
                      <Link
                        to="/login?role=donor"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                        role="menuitem"
                      >
                        As Donor
                      </Link>
                      <Link
                        to="/login?role=organization"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                        role="menuitem"
                      >
                        As Organization
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Signup Dropdown */}
                <div className="relative group" style={{ zIndex: 1000 }}>
                  <button 
                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center relative z-10"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    Sign up
                    <svg 
                      className="ml-1 w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div 
                    className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-0 group-hover:translate-y-1"
                    style={{ zIndex: 1000 }}
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <div className="py-1">
                      <Link
                        to="/signup?role=donor"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                        role="menuitem"
                      >
                        As Donor
                      </Link>
                      <Link
                        to="/signup?role=organization"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                        role="menuitem"
                      >
                        As Organization
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NewNavbar;
