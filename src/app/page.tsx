'use client';

import * as React from 'react';
import { Box, Typography, Button, Container, Grid, Paper, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Link from 'next/link';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

export default function LandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          pt: 15,
          pb: 10,
          background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, mb: 2 }}>
              Sound that <span style={{ color: '#3B82F6' }}>Moves</span> Your Story
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 4, fontWeight: 400 }}>
              Discover thousands of high-quality, watermarked previews for your next big project.
              Download original high-fidelity samples after purchase.
            </Typography>
            
            <Paper
              component="form"
              sx={{
                p: '2px 4px',
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                maxWidth: 600,
                mx: 'auto',
                mb: 6,
                backgroundColor: 'background.paper',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <InputBase
                sx={{ ml: 2, flex: 1 }}
                placeholder="Search sound effects, ambient, cinematic..."
                inputProps={{ 'aria-label': 'search sounds' }}
              />
              <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
                <SearchIcon />
              </IconButton>
            </Paper>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
              <Button variant="contained" size="large" component={Link} href="/browse">
                Start Browsing
              </Button>
              <Button variant="outlined" size="large" component={Link} href="/pricing">
                View Pricing
              </Button>
            </Box>
          </MotionBox>
        </Container>
      </Box>

      {/* Featured Categories */}
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
          Popular Categories
        </Typography>
        <Grid container spacing={3}>
          {['Cinematic', 'Ambient', 'UI/SFX', 'Nature', 'Horror', 'Sci-Fi'].map((cat) => (
            <Grid item xs={12} sm={6} md={4} key={cat}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: 150,
                  display: 'flex',
                  alignItems: 'flex-end',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    bgcolor: 'rgba(255,255,255,0.05)',
                  },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>{cat}</Typography>
                <Box
                  sx={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    opacity: 0.1,
                  }}
                >
                  <PlayArrowIcon sx={{ fontSize: 80 }} />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
