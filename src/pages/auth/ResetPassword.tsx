import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Link,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';

type FormData = {
  password: string;
  confirmPassword: string;
};

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { resetPassword, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();
  
  const { control, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  });

  const password = watch('password');

  const onSubmit = async (data: FormData) => {
    clearError();
    const token = searchParams.get('token');
    const email = searchParams.get('email');
    
    if (!token || !email) {
      console.error('Missing token or email');
      return;
    }

    try {
      // In a real app, you would verify the token and email with your backend
      // For now, we'll just simulate a successful password reset
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSuccess(true);
    } catch (error) {
      console.error('Password reset error:', error);
    }
  };

  // Custom validation for password match
  const validatePasswordMatch = (value: string) => {
    return value === password || 'Passwords do not match';
  };

  if (isSuccess) {
    return (
      <Container component="main" maxWidth="sm">
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: 'success.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Box>
          
          <Typography component="h1" variant="h5" gutterBottom>
            Password Reset Successful
          </Typography>
          
          <Typography variant="body1" color="text.secondary" paragraph>
            Your password has been successfully reset. You can now log in with your new password.
          </Typography>
          
          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, maxWidth: 300 }}
          >
            Continue to Login
          </Button>
        </Box>
      </Container>
    );
  }

  // Check if token and email are present in the URL
  const token = searchParams.get('token');
  const email = searchParams.get('email');
  
  if (!token || !email) {
    return (
      <Container component="main" maxWidth="sm">
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Typography component="h1" variant="h5" gutterBottom>
            Invalid Reset Link
          </Typography>
          
          <Typography variant="body1" color="text.secondary" paragraph>
            The password reset link is invalid or has expired. Please request a new reset link.
          </Typography>
          
          <Button
            component={RouterLink}
            to="/forgot-password"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Request New Reset Link
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Button
          component={RouterLink}
          to="/login"
          startIcon={<ArrowBack />}
          sx={{ alignSelf: 'flex-start', mb: 2, textTransform: 'none' }}
        >
          Back to Login
        </Button>

        <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
          Reset Your Password
        </Typography>
        
        <Typography variant="body1" color="text.secondary" align="center" mb={4}>
          Create a new password for your account.
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%', maxWidth: 400 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={clearError}>
              {error}
            </Alert>
          )}
          
          <Controller
            name="password"
            control={control}
            rules={{
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters',
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message:
                  'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                margin="normal"
                required
                fullWidth
                name="password"
                label="New Password"
                type={showPassword ? 'text' : 'password'}
                id="password"
                autoComplete="new-password"
                error={!!errors.password}
                helperText={errors.password?.message}
                disabled={isLoading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: 'Please confirm your password',
              validate: validatePasswordMatch,
            }}
            render={({ field }) => (
              <TextField
                {...field}
                margin="normal"
                required
                fullWidth
                name="confirmPassword"
                label="Confirm New Password"
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                disabled={isLoading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />

          <Box mt={2} mb={3}>
            <Typography variant="body2" color="text.secondary">
              Password must contain:
            </Typography>
            <Box component="ul" sx={{ pl: 2, mt: 1, mb: 0 }}>
              <Typography
                component="li"
                variant="body2"
                color={/[A-Z]/.test(password) ? 'success.main' : 'text.secondary'}
              >
                At least one uppercase letter
              </Typography>
              <Typography
                component="li"
                variant="body2"
                color={/[a-z]/.test(password) ? 'success.main' : 'text.secondary'}
              >
                At least one lowercase letter
              </Typography>
              <Typography
                component="li"
                variant="body2"
                color={/\d/.test(password) ? 'success.main' : 'text.secondary'}
              >
                At least one number
              </Typography>
              <Typography
                component="li"
                variant="body2"
                color={/[^A-Za-z0-9]/.test(password) ? 'success.main' : 'text.secondary'}
              >
                At least one special character
              </Typography>
              <Typography
                component="li"
                variant="body2"
                color={password?.length >= 8 ? 'success.main' : 'text.secondary'}
              >
                At least 8 characters long
              </Typography>
            </Box>
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={isLoading}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '1rem',
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Reset Password'
            )}
          </Button>

          <Box textAlign="center" mt={3}>
            <Typography variant="body2" color="text.secondary">
              Remember your password?{' '}
              <Link component={RouterLink} to="/login" variant="body2">
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default ResetPassword;
