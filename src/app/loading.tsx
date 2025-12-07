'use client';

import { Box, CircularProgress, Typography, useTheme } from '@mui/material';

export default function Loading() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <CircularProgress size={48} sx={{ mb: 3 }} />
      <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
        Loading...
      </Typography>
    </Box>
  );
}
