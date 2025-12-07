'use client';

import Link from 'next/link';
import { Box, Container, Typography, Chip, Avatar, AvatarGroup, Stack, useTheme, alpha } from '@mui/material';
import { ArrowForward, Star, TrendingUp } from '@mui/icons-material';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  const theme = useTheme();

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 12 }, position: 'relative' }}>
      <Box sx={{ textAlign: 'center', maxWidth: '900px', mx: 'auto' }}>
        {/* Badge */}
        <Chip
          icon={<TrendingUp />}
          label="Trusted by 10,000+ teams worldwide"
          sx={{
            mb: 3,
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            color: theme.palette.primary.main,
            fontWeight: 600,
            fontSize: '0.875rem',
            height: 36,
          }}
        />

        {/* Main Headline */}
        <Typography
          variant="h1"
          sx={{
            mb: 3,
            fontWeight: 800,
            fontSize: { xs: '2.5rem', md: '4rem' },
            lineHeight: 1.1,
            background: theme.palette.mode === 'light'
              ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.success.main} 100%)`
              : `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.success.light} 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          Write Together,
          <br />
          Create Amazing Things
        </Typography>

        {/* Subheadline */}
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            color: theme.palette.text.secondary,
            fontWeight: 400,
            fontSize: { xs: '1.125rem', md: '1.5rem' },
            maxWidth: '700px',
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          The collaborative writing platform that brings your team together.
          Create, edit, and share documents in real-time with powerful tools
          designed for modern teams.
        </Typography>

        {/* CTA Buttons */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
          sx={{ mb: 6 }}
        >
          <Link href="/register" style={{ textDecoration: 'none' }}>
            <Button
              variant="primary"
              size="lg"
              sx={{
                px: 4,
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
              Get Started Free
            </Button>
          </Link>
          <Link href="/login" style={{ textDecoration: 'none' }}>
            <Button
              variant="outline"
              size="lg"
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.125rem',
                fontWeight: 600,
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Sign In
            </Button>
          </Link>
        </Stack>

        {/* Social Proof */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Trusted by teams at
          </Typography>
          <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, fontSize: '0.75rem' } }}>
            <Avatar sx={{ bgcolor: theme.palette.primary.main }}>TC</Avatar>
            <Avatar sx={{ bgcolor: theme.palette.success.main }}>CA</Avatar>
            <Avatar sx={{ bgcolor: theme.palette.error.main }}>SX</Avatar>
            <Avatar sx={{ bgcolor: theme.palette.warning?.main || '#F59E0B' }}>IN</Avatar>
          </AvatarGroup>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Star sx={{ fontSize: 18, color: '#FBBF24' }} />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              4.9/5
            </Typography>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              (2,500+ reviews)
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

