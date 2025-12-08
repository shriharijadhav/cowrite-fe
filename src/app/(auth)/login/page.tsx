'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Box, Container, Typography, Paper, Alert, useTheme } from '@mui/material';
import { useAppDispatch } from '@/store/hooks';
import { setUser, setTokens } from '@/store/slices/authSlice';
import { useSignInMutation } from '@/store/api';
import Header from '@/components/layout/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PublicRoute from '@/components/auth/PublicRoute';

function LoginPageContent() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [signIn, { isLoading, error: signInError, isSuccess }] = useSignInMutation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Handle successful login
  useEffect(() => {
    if (isSuccess) {
      router.push('/docs');
    }
  }, [isSuccess, router]);

  // Handle errors
  useEffect(() => {
    if (signInError) {
      let errorMessage = 'Sign in failed. Please try again.';
      
      // RTK Query error structure: { status, data, error }
      if ('data' in signInError) {
        const errorData = signInError.data as any;
        // Backend returns: { success: false, message: "..." }
        if (errorData?.message) {
          errorMessage = errorData.message;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      } else if ('error' in signInError) {
        const errorObj = signInError.error as any;
        if (errorObj?.message) {
          errorMessage = errorObj.message;
        }
      }
      
      setError(errorMessage);
    }
  }, [signInError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const result = await signIn({ email, password }).unwrap();
      
      // Update Redux state with user and tokens
      dispatch(setUser(result.user));
      dispatch(setTokens({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      }));
      
      // Navigation handled by useEffect
    } catch (error: any) {
      // Extract error message for immediate display
      let errorMessage = 'Sign in failed. Please try again.';
      
      if (error?.data?.message) {
        errorMessage = error.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      console.error('Login error:', error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Header showAuth={false} />
      
      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 4, sm: 6, md: 8 },
          px: { xs: 1.5, sm: 2 },
        }}
      >
        <Container maxWidth="sm" sx={{ width: '100%' }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 3, sm: 4 } }}>
            <Typography 
              variant="h2" 
              sx={{ 
                mb: 1, 
                fontWeight: 700,
                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
              }}
            >
              Welcome back
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.text.secondary,
                fontSize: { xs: '0.875rem', sm: '1rem' },
              }}
            >
              Sign in to your account to continue
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3, md: 4 },
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {error && (
                <Alert severity="error">{error}</Alert>
              )}

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <input type="checkbox" id="remember" />
                  <Typography
                    component="label"
                    htmlFor="remember"
                    variant="body2"
                    sx={{ ml: 1, color: theme.palette.text.secondary, cursor: 'pointer' }}
                  >
                    Remember me
                  </Typography>
                </Box>
                <Link
                  href="#"
                  style={{
                    textDecoration: 'none',
                    color: theme.palette.primary.main,
                    fontSize: '0.875rem',
                  }}
                >
                  Forgot password?
                </Link>
              </Box>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

              <Typography variant="body2" sx={{ textAlign: 'center', color: theme.palette.text.secondary }}>
                Don't have an account?{' '}
                <Link
                  href="/register"
                  style={{
                    color: theme.palette.primary.main,
                    textDecoration: 'none',
                    fontWeight: 500,
                  }}
                >
                  Sign up
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}

export default function LoginPage() {
  return (
    <PublicRoute redirectTo="/docs">
      <LoginPageContent />
    </PublicRoute>
  );
}
