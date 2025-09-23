import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  useTheme,
  IconButton,
  InputAdornment,
  Alert,
  CircularProgress,
} from '@mui/material';
import { CreditCard, AccountBalance, CardGiftcard, ArrowBack } from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';

// Mock function to simulate API call
const processDonation = async (donationData: any) => {
  // In a real app, this would be an API call to your backend
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: 'txn_' + Math.random().toString(36).substr(2, 9),
        amount: donationData.amount,
        campaignId: donationData.campaignId,
      });
    }, 1500);
  });
};\n
// Mock campaign data - replace with actual API call
const getCampaignDetails = (campaignId: string) => {
  const campaigns = {
    '1': {
      id: '1',
      title: 'Education for Underprivileged Children',
      organization: 'Education for All Foundation',
    },
    '2': {
      id: '2',
      title: 'Clean Water Initiative',
      organization: 'Water for Life',
    },
    '3': {
      id: '3',
      title: 'Medical Aid for COVID Relief',
      organization: 'Health First',
    },
  };
  
  return campaigns[campaignId as keyof typeof campaigns] || {
    id: campaignId,
    title: 'General Donation',
    organization: 'Donation Platform',
  };
};

const DonationForm: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { campaignId } = useParams<{ campaignId?: string }>();
  
  const [step, setStep] = useState<'amount' | 'details' | 'payment' | 'confirmation'>('amount');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    amount: '25',
    isRecurring: false,
    frequency: 'one-time',
    name: '',
    email: '',
    phone: '',
    isAnonymous: false,
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
  });

  // Get campaign details
  const campaign = campaignId ? getCampaignDetails(campaignId) : null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAmountSelect = (amount: string) => {
    setFormData(prev => ({
      ...prev,
      amount
    }));
  };

  const handleNext = () => {
    if (step === 'amount') {
      setStep('details');
    } else if (step === 'details') {
      setStep('payment');
    } else if (step === 'payment') {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step === 'details') {
      setStep('amount');
    } else if (step === 'payment') {
      setStep('details');
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Validate form data
      if (!formData.name && !formData.isAnonymous) {
        throw new Error('Please enter your name or select anonymous donation');
      }
      
      if (!formData.email) {
        throw new Error('Please enter your email address');
      }
      
      // Process payment (simulated)
      const result = await processDonation({
        amount: parseFloat(formData.amount),
        campaignId: campaign?.id,
        isRecurring: formData.isRecurring && formData.frequency !== 'one-time',
        frequency: formData.isRecurring ? formData.frequency : 'one-time',
        donorInfo: {
          name: formData.isAnonymous ? 'Anonymous' : formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        paymentMethod: formData.paymentMethod,
      });
      
      console.log('Donation successful:', result);
      setStep('confirmation');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while processing your donation');
      console.error('Donation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Predefined donation amounts
  const amounts = ['10', '25', '50', '100', '250', 'Other'];

  if (step === 'confirmation') {
    return (
      <Box maxWidth={600} mx="auto" textAlign="center" py={6}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            bgcolor: theme.palette.success.light,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Box>
        
        <Typography variant="h4" gutterBottom>Thank You for Your Donation!</Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          We've sent a confirmation email to {formData.email} with the details of your donation.
        </Typography>
        
        <Box mt={4} maxWidth={400} mx="auto" textAlign="left" p={3} bgcolor={theme.palette.grey[50]} borderRadius={2}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Donation Summary</Typography>
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography variant="body2" color="text.secondary">Amount:</Typography>
            <Typography variant="body2" fontWeight="medium">${formData.amount}</Typography>
          </Box>
          {campaign && (
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body2" color="text.secondary">Campaign:</Typography>
              <Typography variant="body2" fontWeight="medium">{campaign.title}</Typography>
            </Box>
          )}
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography variant="body2" color="text.secondary">Payment Method:</Typography>
            <Typography variant="body2" fontWeight="medium" textTransform="capitalize">
              {formData.paymentMethod}
            </Typography>
          </Box>
          {formData.isRecurring && formData.frequency !== 'one-time' && (
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body2" color="text.secondary">Frequency:</Typography>
              <Typography variant="body2" fontWeight="medium" textTransform="capitalize">
                {formData.frequency.replace('-', ' ')}
              </Typography>
            </Box>
          )}
        </Box>
        
        <Box mt={4} display="flex" justifyContent="center" gap={2}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{ px: 4 }}
          >
            Back to Home
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/campaigns')}
            sx={{ px: 4 }}
          >
            Explore More Campaigns
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box maxWidth={800} mx="auto" my={4}>
      <Card elevation={3}>
        <CardContent>
          {/* Progress Indicator */}
          <Box mb={4}>
            <Box display="flex" justifyContent="space-between" position="relative" mb={2}>
              {['amount', 'details', 'payment'].map((stepName, index) => (
                <React.Fragment key={stepName}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: step === stepName 
                        ? theme.palette.primary.main 
                        : step === 'amount' 
                          ? theme.palette.grey[300]
                          : step === 'details' && index < 1
                            ? theme.palette.primary.main
                            : step === 'payment' && index < 2
                              ? theme.palette.primary.main
                              : theme.palette.grey[300],
                      color: step === stepName ? '#fff' : theme.palette.text.secondary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {index + 1}
                  </Box>
                  {index < 2 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: `calc(50px + ${index * 33.33}%)`,
                        right: `calc(50px + ${(1 - index) * 33.33}%)`,
                        height: 2,
                        bgcolor: step === 'payment' || (step === 'details' && index === 0) 
                          ? theme.palette.primary.main 
                          : theme.palette.grey[300],
                        transform: 'translateY(-50%)',
                      }}
                    />
                  )}
                </React.Fragment>
              ))}
            </Box>
            <Box display="flex" justifyContent="space-between" mt={1}>
              <Typography variant="caption" textAlign="center" sx={{ width: 40 }}>Amount</Typography>
              <Typography variant="caption" textAlign="center" sx={{ width: 40 }}>Details</Typography>
              <Typography variant="caption" textAlign="center" sx={{ width: 40 }}>Payment</Typography>
            </Box>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Campaign Info */}
          {campaign && (
            <Box mb={4} p={2} bgcolor={theme.palette.grey[50]} borderRadius={1}>
              <Typography variant="subtitle1" fontWeight="bold">{campaign.title}</Typography>
              <Typography variant="body2" color="text.secondary">{campaign.organization}</Typography>
            </Box>
          )}

          {/* Step 1: Donation Amount */}
          {step === 'amount' && (
            <Box>
              <Typography variant="h6" gutterBottom>Select Donation Amount</Typography>
              <Grid container spacing={2} mb={4}>
                {amounts.map((amount) => (
                  <Grid item xs={6} sm={4} key={amount}>
                    <Button
                      fullWidth
                      variant={formData.amount === amount ? 'contained' : 'outlined'}
                      onClick={() => handleAmountSelect(amount === 'Other' ? '' : amount)}
                      sx={{
                        py: 2,
                        borderRadius: 2,
                        borderColor: formData.amount === amount ? 'transparent' : undefined,
                      }}
                    >
                      {amount === 'Other' ? 'Other' : `$${amount}`}
                    </Button>
                  </Grid>
                ))}
              </Grid>
              
              {formData.amount === '' && (
                <TextField
                  fullWidth
                  label="Enter Amount"
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                  sx={{ mb: 3 }}
                />
              )}

              <FormControl component="fieldset" sx={{ mb: 3 }}>
                <FormLabel component="legend">Donation Type</FormLabel>
                <RadioGroup
                  row
                  name="isRecurring"
                  value={formData.isRecurring ? 'recurring' : 'one-time'}
                  onChange={(e) => {
                    setFormData(prev => ({
                      ...prev,
                      isRecurring: e.target.value === 'recurring',
                      frequency: e.target.value === 'recurring' ? 'monthly' : 'one-time',
                    }));
                  }}
                >
                  <FormControlLabel
                    value="one-time"
                    control={<Radio />}
                    label="One-time"
                  />
                  <FormControlLabel
                    value="recurring"
                    control={<Radio />}
                    label="Monthly"
                  />
                </RadioGroup>
              </FormControl>
              
              {formData.isRecurring && (
                <FormControl component="fieldset" sx={{ mb: 3, ml: 4 }}>
                  <FormLabel component="legend">Frequency</FormLabel>
                  <RadioGroup
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                  >
                    <FormControlLabel
                      value="monthly"
                      control={<Radio />}
                      label="Monthly"
                    />
                    <FormControlLabel
                      value="quarterly"
                      control={<Radio />}
                      label="Quarterly"
                    />
                    <FormControlLabel
                      value="yearly"
                      control={<Radio />}
                      label="Annually"
                    />
                  </RadioGroup>
                </FormControl>
              )}
            </Box>
          )}

          {/* Step 2: Donor Details */}
          {step === 'details' && (
            <Box>
              <Box display="flex" alignItems="center" mb={3}>
                <IconButton onClick={handleBack} sx={{ mr: 1 }}>
                  <ArrowBack />
                </IconButton>
                <Typography variant="h6">Your Information</Typography>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={formData.isAnonymous}
                    required={!formData.isAnonymous}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.isAnonymous}
                        onChange={(e) => {
                          setFormData(prev => ({
                            ...prev,
                            isAnonymous: e.target.checked,
                          }));
                        }}
                        name="isAnonymous"
                        color="primary"
                      />
                    }
                    label="I would like to make this donation anonymously"
                  />
                </Grid>
              </Grid>
              
              <Box mt={4}>
                <Typography variant="body2" color="text.secondary">
                  Your personal data will be used to process your donation and for no other purpose.
                </Typography>
              </Box>
            </Box>
          )}

          {/* Step 3: Payment Details */}
          {step === 'payment' && (
            <Box>
              <Box display="flex" alignItems="center" mb={3}>
                <IconButton onClick={handleBack} sx={{ mr: 1 }}>
                  <ArrowBack />
                </IconButton>
                <Typography variant="h6">Payment Information</Typography>
              </Box>
              
              <FormControl component="fieldset" sx={{ mb: 3 }}>
                <FormLabel component="legend">Payment Method</FormLabel>
                <RadioGroup
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <FormControlLabel
                    value="card"
                    control={<Radio />}
                    label={
                      <Box display="flex" alignItems="center">
                        <CreditCard sx={{ mr: 1 }} />
                        <span>Credit or Debit Card</span>
                      </Box>
                    }
                  />
                  <FormControlLabel
                    value="bank"
                    control={<Radio />}
                    label={
                      <Box display="flex" alignItems="center">
                        <AccountBalance sx={{ mr: 1 }} />
                        <span>Bank Transfer</span>
                      </Box>
                    }
                  />
                  <FormControlLabel
                    value="upi"
                    control={<Radio />}
                    label={
                      <Box display="flex" alignItems="center">
                        <CardGiftcard sx={{ mr: 1 }} />
                        <span>UPI Payment</span>
                      </Box>
                    }
                  />
                </RadioGroup>
              </FormControl>
              
              {formData.paymentMethod === 'card' && (
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Card Number"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Expiry Date"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/YY"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="CVV"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Name on Card"
                      name="nameOnCard"
                      value={formData.nameOnCard}
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>
              )}
              
              {formData.paymentMethod === 'bank' && (
                <Box bgcolor={theme.palette.grey[50]} p={3} borderRadius={1} mb={3}>
                  <Typography variant="subtitle2" gutterBottom>Bank Transfer Details</Typography>
                  <Typography variant="body2" paragraph>
                    Please transfer your donation to the following bank account:
                  </Typography>
                  <Box component="pre" sx={{ 
                    bgcolor: theme.palette.common.white, 
                    p: 2, 
                    borderRadius: 1,
                    overflowX: 'auto',
                  }}>
                    Bank Name: Donation Platform Bank<br />
                    Account Name: Donation Platform Foundation<br />
                    Account Number: 1234 5678 9012 3456<br />
                    IFSC Code: DONA1234567<br />
                    Branch: Main Branch, Mumbai
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Please include your email address as a reference when making the transfer.
                  </Typography>
                </Box>
              )}
              
              {formData.paymentMethod === 'upi' && (
                <Box textAlign="center" py={3}>
                  <Typography variant="body1" gutterBottom>
                    Scan the QR code or use the UPI ID below to complete your donation:
                  </Typography>
                  <Box 
                    component="img" 
                    src="/images/upi-qr.png" 
                    alt="UPI QR Code" 
                    sx={{ 
                      maxWidth: 200, 
                      height: 'auto',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 1,
                      p: 1,
                      mb: 2,
                    }} 
                  />
                  <Typography variant="h6" gutterBottom>
                    UPI ID: donation.platform@upi
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Please include your email address in the payment note for reference.
                  </Typography>
                </Box>
              )}
              
              <Box mt={4} p={3} bgcolor={theme.palette.grey[50]} borderRadius={1}>
                <Typography variant="subtitle2" gutterBottom>Donation Summary</Typography>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2">Amount:</Typography>
                  <Typography variant="body1" fontWeight="medium">
                    ${formData.amount || '0.00'}
                  </Typography>
                </Box>
                {formData.isRecurring && formData.frequency !== 'one-time' && (
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">Frequency:</Typography>
                    <Typography variant="body2" textTransform="capitalize">
                      {formData.frequency.replace('-', ' ')}
                    </Typography>
                  </Box>
                )}
                <Divider sx={{ my: 2 }} />
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body1" fontWeight="bold">Total:</Typography>
                  <Typography variant="h6" color="primary">
                    ${formData.amount || '0.00'}
                    {formData.isRecurring && formData.frequency !== 'one-time' && (
                      <Typography component="span" variant="body2" color="text.secondary">
                        /{formData.frequency.replace('ly', '')}
                      </Typography>
                    )}
                  </Typography>
                </Box>
              </Box>
              
              <Box mt={3}>
                <FormControlLabel
                  control={
                    <Checkbox 
                      name="termsAccepted" 
                      required 
                      color="primary" 
                    />
                  }
                  label={
                    <Typography variant="body2">
                      I agree to the <Link href="/terms" target="_blank">Terms of Service</Link> and{' '}
                      <Link href="/privacy" target="_blank">Privacy Policy</Link>
                    </Typography>
                  }
                />
              </Box>
            </Box>
          )}
          
          {/* Navigation Buttons */}
          <Box mt={6} display="flex" justifyContent={step === 'amount' ? 'flex-end' : 'space-between'}>
            {step !== 'amount' && (
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={isLoading}
                startIcon={<ArrowBack />}
              >
                Back
              </Button>
            )}
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleNext}
              disabled={isLoading || (step === 'amount' && !formData.amount)}
              endIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : null}
              sx={{ minWidth: 150 }}
            >
              {isLoading ? 'Processing...' : step === 'payment' ? 'Donate Now' : 'Continue'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DonationForm;
