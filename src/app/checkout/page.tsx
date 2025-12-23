'use client';

import * as React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  TextField, 
  Button, 
  Stepper, 
  Step, 
  StepLabel,
  Stack,
  Divider
} from '@mui/material';
import { useCart } from '@/context/CartContext';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Link from 'next/link';

const steps = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { total, clearCart } = useCart();
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState(false);

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setCompleted(true);
      clearCart();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  if (completed) {
    return (
      <Container maxWidth="sm" sx={{ py: 15, textAlign: 'center' }}>
        <CheckCircleIcon sx={{ fontSize: 100, color: 'primary.main', mb: 2 }} />
        <Typography variant="h3" gutterBottom>Thank You!</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your purchase was successful. You can now access your high-quality files in your dashboard.
        </Typography>
        <Button variant="contained" component={Link} href="/dashboard" size="large">
          Go to Dashboard
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 800 }}>Checkout</Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 6 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 4, bgcolor: 'background.paper' }}>
            {activeStep === 0 && (
              <Stack spacing={3}>
                <Typography variant="h6">Billing Information</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}><TextField fullWidth label="First Name" variant="outlined" /></Grid>
                  <Grid item xs={6}><TextField fullWidth label="Last Name" variant="outlined" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Email" variant="outlined" /></Grid>
                  <Grid item xs={12}><TextField fullWidth label="Address" variant="outlined" /></Grid>
                </Grid>
              </Stack>
            )}

            {activeStep === 1 && (
              <Stack spacing={3}>
                <Typography variant="h6">Payment Method</Typography>
                <TextField fullWidth label="Card Number" variant="outlined" placeholder="0000 0000 0000 0000" />
                <Grid container spacing={2}>
                  <Grid item xs={6}><TextField fullWidth label="Expiry" variant="outlined" placeholder="MM/YY" /></Grid>
                  <Grid item xs={6}><TextField fullWidth label="CVC" variant="outlined" placeholder="123" /></Grid>
                </Grid>
              </Stack>
            )}

            {activeStep === 2 && (
              <Stack spacing={3}>
                <Typography variant="h6">Review Order</Typography>
                <Typography variant="body1">Please confirm your purchase of digital media items.</Typography>
                <Typography variant="body2" color="text.secondary">
                  By clicking &quot;Place Order&quot;, you agree to our digital license and anti-piracy terms.
                </Typography>
              </Stack>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
              {activeStep !== 0 && (
                <Button onClick={() => setActiveStep(prev => prev - 1)} sx={{ mr: 1 }}>
                  Back
                </Button>
              )}
              <Button variant="contained" onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Place Order' : 'Next'}
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Typography variant="h6" gutterBottom>Order Summary</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, mb: 1 }}>
              <Typography color="text.secondary">Items Total</Typography>
              <Typography>${total.toFixed(2)}</Typography>
            </Box>
            <Divider sx={{ my: 2, opacity: 0.1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary.main">${total.toFixed(2)}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
