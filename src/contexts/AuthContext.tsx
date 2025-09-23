import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:3005/api';

export const UserRole = {
  DONOR: 'DONOR',
  ORGANIZATION: 'ORGANIZATION',
  ADMIN: 'ADMIN'
};

const AuthContext = createContext();

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

interface RegisterData extends LoginCredentials {
  name: string;
  confirmPassword: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (token: string, email: string, password: string) => Promise<void>;
  clearError: () => void;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = 'http://localhost:3005/api';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  const navigate = useNavigate();
  const location = useLocation();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token && userData) {
        try {
          const user = JSON.parse(userData) as User;
          // Verify token with backend in a real app
          setState(prev => ({
            ...prev,
            user,
            token,
            isAuthenticated: true,
            loading: false,
          }));
        } catch (error) {
          console.error('Failed to parse user data:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setState(prev => ({
            ...prev,
            loading: false,
          }));
        }
      } else {
        setState(prev => ({ ...prev, loading: false }));
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(credentials),
      // });
      // const data = await response.json();
      
      // Mock response
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser: User = {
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
      
      setState(prev => ({
        ...prev,
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
        loading: false,
      }));

      // Redirect to dashboard or intended URL
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo);
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to log in',
      }));
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/auth/register`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // });
      // const result = await response.json();
      
      // Mock response
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser: User = {
        id: '1',
        email: data.email,
        name: data.name,
        role: data.role,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const mockToken = 'mock-jwt-token';

      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      setState(prev => ({
        ...prev,
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
        loading: false,
      }));

      navigate('/dashboard');
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Registration failed',
      }));
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
    navigate('/login');
  };

  const requestPasswordReset = async (email: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // In a real app, this would be an API call
      // await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setState(prev => ({ ...prev, loading: false }));
      return true;
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to request password reset',
      }));
      throw error;
    }
  };

  const resetPassword = async (token: string, email: string, password: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // In a real app, this would be an API call
      // await fetch(`${API_BASE_URL}/auth/reset-password`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ token, email, password }),
      // });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setState(prev => ({ ...prev, loading: false }));
      return true;
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to reset password',
      }));
      throw error;
    }
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  const hasRole = (role: UserRole): boolean => {
    return state.user?.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        error: state.error,
        login,
        register,
        logout,
        requestPasswordReset,
        resetPassword,
        clearError,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
      const formattedUserType = userType.toUpperCase();
      const mockUser = {
        id: '1',
        email: email,
        name: email.split('@')[0],
        role: formattedUserType,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=random`,
        ...(formattedUserType === USER_TYPES.ORGANIZATION && {
          organization: email.split('@')[0] + ' Foundation',
          description: 'A non-profit organization dedicated to making a difference',
          website: `https://${email.split('@')[1]}`
        })
      };
      
      // For demo purposes, accept any non-empty password
      if (!email || !password) {
        throw new Error('Email and password are required');
      }
      
      // Store mock data
      localStorage.setItem('token', 'mock-jwt-token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      setState({
        user: mockUser,
        token: 'mock-jwt-token',
        isAuthenticated: true,
        loading: false,
        error: null
      });
      
      return mockUser;
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.message || 'Failed to log in. Please check your credentials.';
      setState(prev => ({
        ...prev,
        error: errorMessage,
        loading: false
      }));
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null
    });
  }, []);

  // Export the auth state and methods
  const signup = useCallback(async (name, email, password, userType = USER_TYPES.DONOR) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      console.log('Sending signup request to:', `${API_BASE_URL}/auth/signup`);
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password: password,
          role: userType.toUpperCase()
        }),
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch (e) {
        console.error('Error parsing JSON response:', e);
        throw new Error('Invalid response from server');
      }

      console.log('Signup response:', { status: response.status, data: responseData });

      if (!response.ok) {
        throw new Error(responseData.message || `Server responded with status ${response.status}`);
      }

      // Automatically log in the user after successful signup
      if (responseData.accessToken && responseData.user) {
        localStorage.setItem('token', responseData.accessToken);
        localStorage.setItem('user', JSON.stringify(responseData.user));
        
        setState({
          user: responseData.user,
          token: responseData.accessToken,
          isAuthenticated: true,
          loading: false,
          error: null
        });
      } else {
        console.warn('Signup successful but missing token or user data:', responseData);
        throw new Error('Incomplete response from server');
      }
    } catch (error) {
      console.error('Signup error:', error);
      const errorMessage = error.message || 'Failed to create account. Please try again.';
      setState(prev => ({
        ...prev,
        error: errorMessage,
        loading: false
      }));
      throw error;
    }
  }, []);

  const value = {
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    error: state.error,
    login,
    logout,
    signup
  };

  return (
    <AuthContext.Provider value={value}>
      {!state.loading ? children : <div>Loading...</div>}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;