'use client';

import Link from 'next/link';
import { Box, Container, Typography, useTheme } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import Button from '@/components/ui/Button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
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
          <ErrorOutlineIcon
            sx={{
              fontSize: 64,
              color: theme.palette.error.main,
              mb: 3,
            }}
          />
          <Typography variant="h2" sx={{ mb: 2, fontWeight: 700 }}>
            Something went wrong!
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: theme.palette.text.secondary }}>
            We encountered an unexpected error. Please try again or return to the home page.
          </Typography>
          {error.digest && (
            <Typography variant="body2" sx={{ mb: 4, color: theme.palette.text.secondary }}>
              Error ID: {error.digest}
            </Typography>
          )}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={reset}>
              Try Again
            </Button>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Button variant="outline">
                Go Home
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
