'use client';

import Link from 'next/link';
import { Box, Container, Typography, useTheme } from '@mui/material';
import Button from '@/components/ui/Button';

export default function NotFound() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.palette.background.default,
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: '9rem',
              fontWeight: 700,
              color: theme.palette.text.secondary,
              opacity: 0.3,
              mb: 2,
            }}
          >
            404
          </Typography>
          <Typography variant="h2" sx={{ mb: 2, fontWeight: 700 }}>
            Page Not Found
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: theme.palette.text.secondary }}>
            The page you're looking for doesn't exist or has been moved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Button variant="primary" size="md">
                Go to Home
              </Button>
            </Link>
            <Link href="/docs" style={{ textDecoration: 'none' }}>
              <Button variant="outline" size="md">
                Go to Dashboard
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
