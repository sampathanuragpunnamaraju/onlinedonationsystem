import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:3005/api';

export const UserRole = {
  DONOR: 'DONOR',
  ORGANIZATION: 'ORGANIZATION',
  ADMIN: 'ADMIN'
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedToken && storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setToken(storedToken);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to parse user data:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(credentials),
      // });
      // const data = await response.json();
      
      // Mock response
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser = {
        id: '1',
        email: credentials.email,
        name: credentials.email.split('@')[0],
        role: UserRole.DONOR,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      const mockToken = 'mock-jwt-token';

      // In a real app, you would verify the token and user data from the API response
      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setToken(mockToken);
      setIsAuthenticated(true);
      setLoading(false);

      // Redirect to dashboard or intended URL
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo);
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to log in';
      setError(errorMessage);
      setLoading(false);
      return { success: false, error: errorMessage };
    }
  };

  const register = async (name, email, password, role = UserRole.DONOR) => {
    try {
      setLoading(true);
      setError(null);

      // Basic validation
      if (!name || !email || !password) {
        throw new Error('Please fill in all fields');
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/auth/register`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name, email, password, role }),
      // });
      // const data = await response.json();
      
      // Mock API call with delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock response data
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      const mockToken = `mock-jwt-token-${Math.random().toString(36).substr(2)}`;

      // Store user data and token
      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setToken(mockToken);
      setIsAuthenticated(true);
      setLoading(false);

      // Redirect to dashboard or intended URL
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo);
      
      return { success: true, user: mockUser };

    } catch (error) {
      const errorMessage = error.message || 'Registration failed';
      setError(errorMessage);
      setLoading(false);
      return { success: false, error: errorMessage };
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    navigate('/login');
  }, [navigate]);

  const requestPasswordReset = async (email) => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would be an API call
      // await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to request password reset';
      setError(errorMessage);
      setLoading(false);
      return { success: false, error: errorMessage };
    }
  };

  const resetPassword = async (token, email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would be an API call
      // await fetch(`${API_BASE_URL}/auth/reset-password`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ token, email, password }),
      // });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to reset password';
      setError(errorMessage);
      setLoading(false);
      return { success: false, error: errorMessage };
    }
  };

  const clearError = () => {
    setError(null);
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    signup: register, // Alias for register to match the signup function name used in the Signup component
    register,
    logout,
    requestPasswordReset,
    resetPassword,
    clearError,
    hasRole,
    UserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
