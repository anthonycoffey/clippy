'use client';

import * as React from 'react';
import { Box, Container, Typography, Link, Stack, IconButton, Grid } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        py: 6, 
        px: 2, 
        mt: 'auto', 
        backgroundColor: 'background.paper',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          <Grid item xs={12} md={4}>
            <Typography variant="h6" color="primary.main" sx={{ fontWeight: 800, mb: 2 }}>
              SONICSTREAM
            </Typography>
            <Typography variant="body2" color="text.secondary">
              The world&apos;s premier marketplace for high-fidelity sound effects and musical samples. Built for creators, by creators.
            </Typography>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>
              Product
            </Typography>
            <Stack spacing={1}>
              <Link href="/browse" color="inherit" underline="none" variant="body2">Browse</Link>
              <Link href="#" color="inherit" underline="none" variant="body2">Pricing</Link>
              <Link href="#" color="inherit" underline="none" variant="body2">Licenses</Link>
            </Stack>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>
              Company
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="inherit" underline="none" variant="body2">About</Link>
              <Link href="#" color="inherit" underline="none" variant="body2">Blog</Link>
              <Link href="#" color="inherit" underline="none" variant="body2">Contact</Link>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>
              Follow Us
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton color="inherit" size="small"><GitHubIcon /></IconButton>
              <IconButton color="inherit" size="small"><TwitterIcon /></IconButton>
              <IconButton color="inherit" size="small"><LinkedInIcon /></IconButton>
            </Stack>
          </Grid>
        </Grid>
        <Box sx={{ mt: 8, pt: 3, borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} SonicStream Inc. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
