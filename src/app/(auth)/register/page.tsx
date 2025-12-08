'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Box, Container, Typography, Paper, Alert, useTheme } from '@mui/material';
import { useAppDispatch } from '@/store/hooks';
import { setUser, setTokens } from '@/store/slices/authSlice';
import { useSignUpMutation } from '@/store/api';
import Header from '@/components/layout/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PublicRoute from '@/components/auth/PublicRoute';

function RegisterPageContent() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [signUp, { isLoading, error: signUpError, isSuccess }] = useSignUpMutation();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');

  // Handle successful registration
  useEffect(() => {
    if (isSuccess) {
      router.push('/docs');
    }
  }, [isSuccess, router]);

  // Handle errors
  useEffect(() => {
    if (signUpError) {
      let errorMessage = 'Registration failed. Please try again.';
      
      // RTK Query error structure: { status, data, error }
      if ('data' in signUpError) {
        const errorData = signUpError.data as any;
        // Backend returns: { success: false, message: "..." }
        if (errorData?.message) {
          errorMessage = errorData.message;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      } else if ('error' in signUpError) {
        const errorObj = signUpError.error as any;
        if (errorObj?.message) {
          errorMessage = errorObj.message;
        }
      }
      
      setLocalError(errorMessage);
    }
  }, [signUpError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    // Client-side validation
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    try {
      const result = await signUp({ 
        firstName,
        lastName: lastName.trim() || undefined,
        email, 
        password, 
        confirmPassword 
      }).unwrap();
      
      // Update Redux state with user and tokens
      dispatch(setUser(result.user));
      dispatch(setTokens({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      }));
      
      // Navigation handled by useEffect
    } catch (error: any) {
      // Extract error message for immediate display
      let errorMessage = 'Registration failed. Please try again.';
      
      if (error?.data?.message) {
        errorMessage = error.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }
      
      setLocalError(errorMessage);
      console.error('Registration error:', error);
    }
  };

  const error = localError;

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
              Create your account
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.text.secondary,
                fontSize: { xs: '0.875rem', sm: '1rem' },
              }}
            >
              Get started with CoWrite today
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
                label="First Name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="John"
              />

              <Input
                label="Last Name (Optional)"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
              />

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

              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="••••••••"
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isLoading}
              >
                {isLoading ? 'Creating account...' : 'Sign Up'}
              </Button>

              <Typography variant="body2" sx={{ textAlign: 'center', color: theme.palette.text.secondary }}>
                Already have an account?{' '}
                <Link
                  href="/login"
                  style={{
                    color: theme.palette.primary.main,
                    textDecoration: 'none',
                    fontWeight: 500,
                  }}
                >
                  Sign in
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}

export default function RegisterPage() {
  return (
    <PublicRoute redirectTo="/docs">
      <RegisterPageContent />
    </PublicRoute>
  );
}
