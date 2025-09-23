import React, { useState } from 'react';
import { useNavigate, Link as RouterLink, useLocation } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  Link,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Divider,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

type FormData = {
  role: 'donor' | 'organization';
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
  organizationName?: string;
  organizationWebsite?: string;
  organizationDescription?: string;
};

const Register: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { register: registerUser, isLoading, error, clearError } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Set initial role from URL if present (e.g., /register/organization)
  const roleFromUrl = location.pathname.includes('organization') ? 'organization' : 'donor';
  
  const { control, handleSubmit, watch, formState: { errors }, trigger, setValue } = useForm<FormData>({
    defaultValues: {
      role: roleFromUrl,
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
      organizationName: '',
      organizationWebsite: '',
      organizationDescription: '',
    },
    mode: 'onChange',
  });

  const role = watch('role');
  const password = watch('password');
  const email = watch('email');

  const steps = [
    'Account Type',
    'Basic Information',
    role === 'organization' ? 'Organization Details' : 'Account Security',
    'Review & Submit',
  ];

  const handleNext = async () => {
    let isValid = false;
    
    // Validate current step before proceeding
    if (activeStep === 0) {
      isValid = await trigger('role');
    } else if (activeStep === 1) {
      isValid = await trigger(['name', 'email']);
    } else if (activeStep === 2) {
      if (role === 'organization') {
        isValid = await trigger(['organizationName', 'organizationWebsite']);
      } else {
        isValid = await trigger(['password', 'confirmPassword']);
      }
    } else if (activeStep === 3) {
      isValid = await trigger('agreeToTerms');
    }

    if (isValid && activeStep < steps.length - 1) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    clearError();
  };

  const onSubmit = async (data: FormData) => {
    clearError();
    
    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        role: data.role,
        ...(data.role === 'organization' && {
          organizationName: data.organizationName,
          organizationWebsite: data.organizationWebsite,
          organizationDescription: data.organizationDescription,
        }),
      });
      
      // Redirect is handled in the auth context after successful registration
    } catch (error) {
      // Error is already handled in the auth context
      console.error('Registration error:', error);
    }
  };

  // Custom validation for password match
  const validatePasswordMatch = (value: string) => {
    return value === password || 'Passwords do not match';
  };

  // Custom validation for website URL format
  const validateWebsite = (value: string) => {
    if (!value) return true; // Optional field
    const pattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/;
    return pattern.test(value) || 'Please enter a valid website URL';
  };

  // Render step content based on active step
  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              I am registering as a:
            </Typography>
            <Controller
              name="role"
              control={control}
              rules={{ required: 'Please select a role' }}
              render={({ field }) => (
                <FormControl fullWidth margin="normal" error={!!errors.role}>
                  <Select
                    {...field}
                    labelId="role-label"
                    id="role"
                    disabled={isLoading}
                    onChange={(e) => {
                      field.onChange(e);
                      // Reset organization-specific fields if role changes
                      if (e.target.value !== 'organization') {
                        setValue('organizationName', '');
                        setValue('organizationWebsite', '');
                        setValue('organizationDescription', '');
                      }
                    }}
                    sx={{ textTransform: 'capitalize' }}
                  >
                    <MenuItem value="donor">Donor</MenuItem>
                    <MenuItem value="organization">Organization</MenuItem>
                  </Select>
                  {errors.role && (
                    <FormHelperText>{errors.role.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
            <Box mt={3} p={2} bgcolor={theme.palette.grey[50]} borderRadius={1}>
              <Typography variant="subtitle2" gutterBottom>
                {role === 'donor' ? 'Donor Account' : 'Organization Account'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {role === 'donor'
                  ? 'Create a personal account to make donations, track your giving history, and save your favorite causes.'
                  : 'Create an organization account to start fundraising, manage campaigns, and connect with donors.'}
              </Typography>
            </Box>
          </Box>
        );

      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Controller
                name="name"
                control={control}
                rules={{
                  required: 'Name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label={role === 'donor' ? 'Full Name' : 'Your Name'}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    disabled={isLoading}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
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
                    fullWidth
                    label="Email Address"
                    type="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    disabled={isLoading}
                  />
                )}
              />
            </Grid>
            {role === 'organization' && (
              <Grid item xs={12}>
                <Controller
                  name="organizationName"
                  control={control}
                  rules={{
                    required: 'Organization name is required',
                    minLength: {
                      value: 3,
                      message: 'Organization name must be at least 3 characters',
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Organization Name"
                      error={!!errors.organizationName}
                      helperText={errors.organizationName?.message}
                      disabled={isLoading}
                    />
                  )}
                />
              </Grid>
            )}
          </Grid>
        );

      case 2:
        if (role === 'organization') {
          return (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Controller
                  name="organizationWebsite"
                  control={control}
                  rules={{
                    validate: validateWebsite,
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Organization Website"
                      placeholder="https://example.com"
                      error={!!errors.organizationWebsite}
                      helperText={
                        errors.organizationWebsite?.message ||
                        'Your organization\'s website (optional)'
                      }
                      disabled={isLoading}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="organizationDescription"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Organization Description"
                      multiline
                      rows={4}
                      placeholder="Tell us about your organization's mission and work..."
                      disabled={isLoading}
                    />
                  )}
                />
              </Grid>
            </Grid>
          );
        } else {
          return (
            <Grid container spacing={2}>
              <Grid item xs={12}>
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
                      fullWidth
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      error={!!errors.password}
                      helperText={
                        errors.password?.message ||
                        'Use 8+ characters with a mix of letters, numbers & symbols'
                      }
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
                </Grid>
                <Grid item xs={12}>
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
                        fullWidth
                        label="Confirm Password"
                        type={showConfirmPassword ? 'text' : 'password'}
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
                </Grid>
                <Grid item xs={12}>
                  <Box mt={2}>
                    <Typography variant="body2" color="text.secondary">
                      Password must contain:
                    </Typography>
                    <Box component="ul" sx={{ pl: 2, mt: 1, mb: 0 }}>
                      <Typography
                        component="li"
                        variant="body2"
                        color={
                          /[A-Z]/.test(password) ? 'success.main' : 'text.secondary'
                        }
                      >
                        At least one uppercase letter
                      </Typography>
                      <Typography
                        component="li"
                        variant="body2"
                        color={
                          /[a-z]/.test(password) ? 'success.main' : 'text.secondary'
                        }
                      >
                        At least one lowercase letter
                      </Typography>
                      <Typography
                        component="li"
                        variant="body2"
                        color={
                          /\d/.test(password) ? 'success.main' : 'text.secondary'
                        }
                      >
                        At least one number
                      </Typography>
                      <Typography
                        component="li"
                        variant="body2"
                        color={
                          /[^A-Za-z0-9]/.test(password)
                            ? 'success.main'
                            : 'text.secondary'
                        }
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
                </Grid>
              </Grid>
            );
          }

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Your Information
            </Typography>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Account Type
              </Typography>
              <Typography variant="body1" gutterBottom textTransform="capitalize">
                {role}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Personal Information
              </Typography>
              <Typography variant="body1" gutterBottom>
                {watch('name')}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {email}
              </Typography>

              {role === 'organization' && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Organization Details
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {watch('organizationName')}
                  </Typography>
                  {watch('organizationWebsite') && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {watch('organizationWebsite')}
                    </Typography>
                  )}
                  {watch('organizationDescription') && (
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {watch('organizationDescription')}
                    </Typography>
                  )}
                </>
              )}

              {role !== 'organization' && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Password
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ••••••••••
                  </Typography>
                </>
              )}
            </Paper>

            <Controller
              name="agreeToTerms"
              control={control}
              rules={{
                validate: (value) =>
                  value === true || 'You must accept the terms and conditions',
              }}
              render={({ field }) => (
                <FormControl error={!!errors.agreeToTerms} fullWidth>
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...field}
                        checked={field.value}
                        color="primary"
                        disabled={isLoading}
                      />
                    }
                    label={
                      <Typography variant="body2">
                        I agree to the{' '}
                        <Link href="/terms" target="_blank" color="primary">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" target="_blank" color="primary">
                          Privacy Policy
                        </Link>
                      </Typography>
                    }
                  />
                  {errors.agreeToTerms && (
                    <FormHelperText error>
                      {errors.agreeToTerms.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />

            {role === 'organization' && (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  <strong>Note:</strong> Organization accounts require manual
                  verification. You'll receive an email once your account is
                  approved, which may take up to 2 business days.
                </Typography>
              </Alert>
            )}
          </Box>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          marginTop: 4,
          marginBottom: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box width="100%" maxWidth={800}>
          <Button
            component={RouterLink}
            to="/login"
            startIcon={<ArrowBack />}
            sx={{ mb: 2, textTransform: 'none' }}
          >
            Back to Login
          </Button>

          <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
            Create an Account
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={4}>
            Join our community to {role === 'donor' ? 'support causes you care about' : 'start receiving donations for your cause'}
          </Typography>

          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{ mb: 4, display: { xs: 'none', md: 'flex' } }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          <Stepper
            activeStep={activeStep}
            orientation="vertical"
            sx={{ mb: 4, display: { xs: 'block', md: 'none' } }}
          >
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel>
                  <Typography variant="subtitle2">{label}</Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={clearError}>
              {error}
            </Alert>
          )}

          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 4 },
              borderRadius: 2,
              borderColor: 'divider',
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              {getStepContent(activeStep)}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  disabled={activeStep === 0 || isLoading}
                  onClick={handleBack}
                  sx={{ textTransform: 'none' }}
                >
                  Back
                </Button>

                {activeStep === steps.length - 1 ? (
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={isLoading}
                    sx={{ minWidth: 120, textTransform: 'none' }}
                  >
                    {isLoading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    disabled={isLoading}
                    sx={{ minWidth: 120, textTransform: 'none' }}
                  >
                    Next
                  </Button>
                )}
              </Box>
            </form>
          </Paper>

          <Box mt={3} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link
                component={RouterLink}
                to="/login"
                color="primary"
                fontWeight="medium"
                sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Register;
