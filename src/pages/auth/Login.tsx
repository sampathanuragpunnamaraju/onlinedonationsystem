import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  Link,
  TextField,
  Typography,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff, Google, Facebook, GitHub } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

type FormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};

const Login: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    clearError();
    try {
      await login({ email: data.email, password: data.password });
      // Redirect is handled in the auth context after successful login
    } catch (error) {
      // Error is already handled in the auth context
      console.error('Login error:', error);
    }
  };

  const handleGoogleLogin = () => {
    // Implement Google OAuth
    console.log('Google login');
  };

  const handleFacebookLogin = () => {
    // Implement Facebook OAuth
    console.log('Facebook login');
  };

  const handleGitHubLogin = () => {
    // Implement GitHub OAuth
    console.log('GitHub login');
  };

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
        <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
          Welcome Back
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" mb={4}>
          Sign in to your account to continue
        </Typography>

        <Box width="100%" mt={2}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleGoogleLogin}
                startIcon={<Google />}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'text.primary',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                Google
              </Button>
            </Grid>
            <Grid item xs={12} sm>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleFacebookLogin}
                startIcon={<Facebook color="primary" />}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'text.primary',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                Facebook
              </Button>
            </Grid>
            <Grid item xs={12} sm>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleGitHubLogin}
                startIcon={<GitHub />}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'text.primary',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                GitHub
              </Button>
            </Grid>
          </Grid>

          <Box sx={{ my: 3, display: 'flex', alignItems: 'center' }}>
            <Divider sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary" sx={{ px: 2 }}>
              OR
            </Typography>
            <Divider sx={{ flexGrow: 1 }} />
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={clearError}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  autoComplete="email"
                  autoFocus
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={isLoading}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              rules={{
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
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

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 2 }}>
              <Controller
                name="rememberMe"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...field}
                        value="remember"
                        color="primary"
                        disabled={isLoading}
                      />
                    }
                    label="Remember me"
                  />
                )}
              />
              <Link
                component={RouterLink}
                to="/forgot-password"
                variant="body2"
                color="primary"
                sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{
                mt: 1,
                mb: 3,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
              }}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Sign In'
              )}
            </Button>

            <Box textAlign="center" mt={3}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/register"
                  variant="body2"
                  color="primary"
                  fontWeight="medium"
                  sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  Sign up
                </Link>
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                Are you an organization?{' '}
                <Link
                  component={RouterLink}
                  to="/register/organization"
                  variant="body2"
                  color="primary"
                  fontWeight="medium"
                  sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  Register as organization
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Login;
