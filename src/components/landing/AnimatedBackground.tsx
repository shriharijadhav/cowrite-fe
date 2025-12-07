'use client';

import { Box, useTheme, alpha } from '@mui/material';

interface AnimatedBackgroundProps {
  scrollY: number;
}

export default function AnimatedBackground({ scrollY }: AnimatedBackgroundProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100vh',
        background: theme.palette.mode === 'light'
          ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.success.main, 0.05)} 100%)`
          : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.success.main, 0.1)} 100%)`,
        zIndex: 0,
        transform: `translateY(${scrollY * 0.5}px)`,
        transition: 'transform 0.1s ease-out',
      }}
    />
  );
}

