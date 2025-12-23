'use client';

import * as React from 'react';
import { 
  Box, 
  IconButton, 
  Slider, 
  Stack,
  Tooltip
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import SecurityIcon from '@mui/icons-material/Security';

interface AudioPlayerProps {
  url: string;
  isWatermarked?: boolean;
}

export default function AudioPlayer({ url, isWatermarked = true }: AudioPlayerProps) {
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  // Anti-piracy: Prevent right-click and basic scraping
  const preventActions = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <Box 
      sx={{ 
        p: 2, 
        bgcolor: 'background.paper', 
        borderRadius: 2, 
        border: '1px solid rgba(255,255,255,0.05)',
        width: '100%' 
      }}
      onContextMenu={preventActions}
    >
      <audio 
        ref={audioRef} 
        src={url} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={() => setPlaying(false)}
        controlsList="nodownload" // Basic HTML5 protection
      />
      
      <Stack direction="row" spacing={2} alignItems="center">
        <IconButton onClick={togglePlay} color="primary">
          {playing ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>
        
        <Box sx={{ flexGrow: 1 }}>
          <Slider 
            value={progress} 
            onChange={(_, val) => {
                if (audioRef.current) {
                    audioRef.current.currentTime = (Number(val) / 100) * audioRef.current.duration;
                }
            }}
            size="small"
            sx={{
              color: 'primary.main',
              '& .MuiSlider-thumb': {
                width: 12,
                height: 12,
              },
            }}
          />
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          {isWatermarked && (
            <Tooltip title="Watermarked Preview (Protected)">
              <SecurityIcon sx={{ fontSize: 18, color: 'text.secondary', opacity: 0.5 }} />
            </Tooltip>
          )}
          <VolumeUpIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
        </Stack>
      </Stack>
    </Box>
  );
}
