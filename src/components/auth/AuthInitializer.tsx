'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setUser, setTokens } from '@/store/slices/authSlice';
import { useCheckAuthStatusQuery } from '@/store/api';

/**
 * AuthInitializer component
 * Initializes authentication state on app load using RTK Query
 * Best practice: Centralized auth initialization to ensure auth state is synced
 */
export default function AuthInitializer() {
  const dispatch = useAppDispatch();
  const { data: authData } = useCheckAuthStatusQuery();

  useEffect(() => {
    // Sync RTK Query result to Redux state
    if (authData) {
      dispatch(setUser(authData.user));
      dispatch(setTokens({
        accessToken: authData.accessToken,
        refreshToken: authData.refreshToken,
      }));
    }
  }, [authData, dispatch]);

  // This component doesn't render anything
  return null;
}

