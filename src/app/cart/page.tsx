'use client';

import * as React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Paper, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemSecondaryAction, 
  IconButton, 
  Button, 
  Divider,
  Stack,
  Grid
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 15, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>Your cart is empty</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Looks like you haven&apos;t added any sounds yet.
        </Typography>
        <Button variant="contained" component={Link} href="/browse" size="large">
          Browse Sounds
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 800 }}>Your Cart</Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ p: 0, bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)' }}>
            <List disablePadding>
              {cart.map((item, index) => (
                <React.Fragment key={item.id}>
                  <ListItem sx={{ p: 3 }}>
                    <ListItemText 
                      primary={item.name} 
                      secondary={`ID: ${item.id}`}
                      primaryTypographyProps={{ fontWeight: 600 }}
                    />
                    <Typography sx={{ mr: 4, fontWeight: 700 }}>${item.price.toFixed(2)}</Typography>
                    <ListItemSecondaryAction>
                      <IconButton edge="end" onClick={() => removeFromCart(item.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < cart.length - 1 && <Divider sx={{ opacity: 0.1 }} />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Typography variant="h6" gutterBottom>Order Summary</Typography>
            <Stack spacing={2} sx={{ my: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography>${total.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Tax</Typography>
                <Typography>$0.00</Typography>
              </Box>
              <Divider sx={{ opacity: 0.1 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" color="primary.main">${total.toFixed(2)}</Typography>
              </Box>
            </Stack>
            <Button 
              variant="contained" 
              fullWidth 
              size="large" 
              component={Link} 
              href="/checkout"
              startIcon={<ShoppingCartCheckoutIcon />}
            >
              Checkout
            </Button>
            <Button 
              fullWidth 
              sx={{ mt: 2 }} 
              component={Link} 
              href="/browse"
              endIcon={<ArrowForwardIcon />}
            >
              Continue Shopping
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
