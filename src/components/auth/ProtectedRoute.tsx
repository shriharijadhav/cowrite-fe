'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/selectors/authSelectors';
import { setUser, setTokens } from '@/store/slices/authSlice';
import { useCheckAuthStatusQuery } from '@/store/api';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { data: authData, isLoading, isError } = useCheckAuthStatusQuery();

  // Sync RTK Query result to Redux state
  useEffect(() => {
    if (authData) {
      dispatch(setUser(authData.user));
      dispatch(setTokens({
        accessToken: authData.accessToken,
        refreshToken: authData.refreshToken,
      }));
    }
  }, [authData, dispatch]);

  useEffect(() => {
    // Redirect to login if not authenticated and not loading
    if (!isLoading && !isAuthenticated && !authData) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, authData, router]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-neutral-200 border-t-neutral-900 mb-4"></div>
          <p className="text-neutral-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

