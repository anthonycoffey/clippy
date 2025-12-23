'use client';

import * as React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Button,
  Avatar,
  Stack,
  Divider
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import HistoryIcon from '@mui/icons-material/History';
import LibraryMusicIcon from '@mui/icons-material/LibraryMusic';

const MOCK_PURCHASES = [
  { id: '1', name: 'Cinematic Whoosh 01', date: '2023-10-24', price: 5.99, format: 'WAV (24-bit)' },
  { id: '2', name: 'Cyberpunk UI Click', date: '2023-10-22', price: 2.99, format: 'WAV (24-bit)' },
];

export default function DashboardPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Grid container spacing={4}>
        {/* Profile Summary */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'background.paper' }}>
            <Avatar 
              sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: '2.5rem' }}
            >
              JD
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>John Doe</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>john.doe@example.com</Typography>
            <Button variant="outlined" sx={{ mt: 2 }} size="small">Edit Profile</Button>
            
            <Divider sx={{ my: 4, opacity: 0.1 }} />
            
            <Stack spacing={2} sx={{ textAlign: 'left' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <LibraryMusicIcon color="primary" />
                <Typography variant="body2">12 Items in Library</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <HistoryIcon color="primary" />
                <Typography variant="body2">5 Recent Purchases</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Library / Purchase History */}
        <Grid item xs={12} md={8}>
          <Typography variant="h4" sx={{ mb: 4, fontWeight: 800 }}>Purchased Media</Typography>
          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid rgba(255,255,255,0.05)' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Sound Name</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Format</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {MOCK_PURCHASES.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>{row.format}</TableCell>
                    <TableCell align="right">
                      <Button 
                        variant="contained" 
                        size="small" 
                        startIcon={<DownloadIcon />}
                        sx={{ borderRadius: 1 }}
                      >
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ mt: 4, p: 3, bgcolor: 'rgba(59, 130, 246, 0.05)', borderRadius: 2, border: '1px dashed #3B82F6' }}>
            <Typography variant="subtitle2" color="primary.main" gutterBottom>
              Anti-Piracy Policy
            </Typography>
            <Typography variant="caption" color="text.secondary">
              All downloads are uniquely watermarked for your account. Sharing your purchased media is a violation of our terms of service and can lead to account termination. High-fidelity files are served via secure, time-limited links.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
