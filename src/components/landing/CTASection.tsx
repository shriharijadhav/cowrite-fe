'use client';

import Link from 'next/link';
import { Box, Container, Typography, Card, Stack, useTheme, alpha } from '@mui/material';
import { ArrowForward, CheckCircle } from '@mui/icons-material';
import Button from '@/components/ui/Button';

export default function CTASection() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: theme.palette.mode === 'light'
          ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.success.main, 0.1)} 100%)`
          : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)} 0%, ${alpha(theme.palette.success.main, 0.2)} 100%)`,
      }}
    >
      <Container maxWidth="md">
        <Card
          sx={{
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            backgroundColor: theme.palette.background.paper,
            border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            borderRadius: 4,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              mb: 2,
              fontWeight: 700,
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            Ready to get started?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              fontSize: '1.125rem',
              color: theme.palette.text.secondary,
            }}
          >
            Join thousands of teams already using CoWrite to collaborate better
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Link href="/register" style={{ textDecoration: 'none' }}>
              <Button
                variant="primary"
                size="lg"
                sx={{
                  px: 5,
                  py: 1.5,
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  boxShadow: `0 4px 14px 0 ${alpha(theme.palette.primary.main, 0.4)}`,
                  '&:hover': {
                    boxShadow: `0 6px 20px 0 ${alpha(theme.palette.primary.main, 0.5)}`,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
                endIcon={<ArrowForward />}
              >
                Start Free Trial
              </Button>
            </Link>
            <Link href="/login" style={{ textDecoration: 'none' }}>
              <Button
                variant="outline"
                size="lg"
                sx={{
                  px: 5,
                  py: 1.5,
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  borderWidth: 2,
                }}
              >
                Sign In
              </Button>
            </Link>
          </Stack>
          <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
            <CheckCircle sx={{ fontSize: 18, color: theme.palette.success.main }} />
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              No credit card required • Free forever plan available • Cancel anytime
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}

