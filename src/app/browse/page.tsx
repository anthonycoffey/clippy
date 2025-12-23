'use client';

import * as React from 'react';
import { 
  Container, 
  Grid, 
  Typography, 
  Box, 
  Card, 
  CardContent, 
  Button, 
  TextField, 
  InputAdornment,
  Chip,
  Stack
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AudioPlayer from '@/components/AudioPlayer';
import { useCart } from '@/context/CartContext';

const MOCK_SOUNDS = [
  { id: '1', name: 'Cinematic Whoosh 01', category: 'Cinematic', price: 5.99, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '2', name: 'Cyberpunk UI Click', category: 'UI/SFX', price: 2.99, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: '3', name: 'Deep Forest Ambience', category: 'Nature', price: 9.99, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: '4', name: 'Industrial Impact', category: 'Cinematic', price: 4.50, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: '5', name: 'Digital Rain', category: 'Ambient', price: 7.99, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: '6', name: 'Alien Breath', category: 'Horror', price: 6.99, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
];

export default function BrowsePage() {
  const { addToCart } = useCart();
  const [search, setSearch] = React.useState('');

  const filteredSounds = MOCK_SOUNDS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" sx={{ mb: 2, fontWeight: 800 }}>
          Browse Library
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Discover the perfect sound for your production. All previews are watermarked.
        </Typography>

        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search sounds, categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
          sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredSounds.map((sound) => (
          <Grid item xs={12} key={sound.id}>
            <Card 
              elevation={0} 
              sx={{ 
                bgcolor: 'background.paper', 
                border: '1px solid rgba(255,255,255,0.05)',
                '&:hover': { borderColor: 'primary.main' },
                transition: 'border-color 0.2s'
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={4}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>{sound.name}</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip label={sound.category} size="small" variant="outlined" />
                      <Typography variant="body2" color="primary.main" sx={{ alignSelf: 'center', fontWeight: 700 }}>
                        ${sound.price}
                      </Typography>
                    </Stack>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <AudioPlayer url={sound.url} />
                  </Grid>

                  <Grid item xs={12} md={2} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="contained" 
                      startIcon={<AddShoppingCartIcon />}
                      onClick={() => addToCart({
                        id: sound.id,
                        name: sound.name,
                        price: sound.price,
                        previewUrl: sound.url
                      })}
                      fullWidth
                    >
                      Add
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
