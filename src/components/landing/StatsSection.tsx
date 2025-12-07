'use client';

import { Box, Container, Typography, useTheme } from '@mui/material';
import { stats } from './landing.data';

export default function StatsSection() {
  const theme = useTheme();

  const getColor = (color: 'primary' | 'success' | 'error' | 'warning') => {
    switch (color) {
      case 'primary':
        return theme.palette.primary.main;
      case 'success':
        return theme.palette.success.main;
      case 'error':
        return theme.palette.error.main;
      case 'warning':
        return theme.palette.warning?.main || '#F59E0B';
      default:
        return theme.palette.primary.main;
    }
  };

  return (
    <Box
      sx={{
        py: { xs: 6, md: 8 },
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 4, textAlign: 'center' }}>
          {stats.map((stat, index) => (
            <Box key={index}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: getColor(stat.color),
                  mb: 1,
                }}
              >
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

