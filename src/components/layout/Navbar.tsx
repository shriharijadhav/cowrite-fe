'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AppBar, Toolbar, Box, IconButton, Typography, useTheme, Menu, MenuItem, Avatar, Divider, useMediaQuery } from '@mui/material';
import { Brightness4, Brightness7, Logout, Menu as MenuIcon } from '@mui/icons-material';
import { useThemeMode } from '../providers/ThemeProvider';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectIsAuthenticated, selectCurrentUser, selectAuthLoading } from '@/store/selectors/authSelectors';
import { clearAuth } from '@/store/slices/authSlice';
import { useLogoutMutation } from '@/store/api';
import { useSidebar } from './SidebarContext';
import Button from '../ui/Button';

interface NavbarProps {
  showAuth?: boolean;
}

export default function Navbar({ showAuth = true }: NavbarProps) {
  const router = useRouter();
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  const user = useAppSelector(selectCurrentUser);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { toggleMobileSidebar } = useSidebar();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    // Close menu
    setAnchorEl(null);
    
    // Clear tokens from localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
    
    // Clear Redux auth state
    dispatch(clearAuth());
    
    // Invalidate cache (fire and forget - don't wait for it)
    logout().catch(() => {
      // Ignore errors - we're logging out anyway
    });
    
    // Redirect to login page (replace prevents back button)
    router.replace('/login');
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (user?.firstName) {
      const firstInitial = user.firstName[0].toUpperCase();
      const lastInitial = user.lastName ? user.lastName[0].toUpperCase() : '';
      return (firstInitial + lastInitial).slice(0, 2);
    }
    return user?.email?.[0].toUpperCase() || 'U';
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1, sm: 2 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Mobile sidebar toggle */}
          {isAuthenticated && !isLoading && isMobile && (
            <IconButton
              onClick={toggleMobileSidebar}
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                mr: 1,
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Link href={isAuthenticated ? '/docs' : '/'} style={{ textDecoration: 'none', color: 'inherit' }}>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 700,
                fontSize: { xs: '1rem', sm: '1.25rem' },
              }}
            >
              CoWrite
            </Typography>
          </Link>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 2 } }}>
          {/* Theme Toggle */}
          <IconButton onClick={toggleTheme} color="inherit" size="small">
            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>

          {/* Show auth buttons only if not authenticated AND showAuth is true */}
          {/* Wait for auth state to load before showing buttons */}
          {!isLoading && !isAuthenticated && showAuth ? (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                  Log in
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">Sign up</Button>
              </Link>
            </>
          ) : !isLoading && isAuthenticated ? (
            <>
              <Link href="/docs">
                <Button variant="ghost" size="sm" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                  Documents
                </Button>
              </Link>
              <IconButton
                onClick={handleMenuOpen}
                size="small"
                sx={{ ml: { xs: 0, sm: 1 } }}
              >
                <Avatar sx={{ width: { xs: 28, sm: 32 }, height: { xs: 28, sm: 32 }, bgcolor: theme.palette.primary.main }}>
                  {getUserInitials()}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
              >
                <MenuItem disabled>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {user?.fullName || 'User'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      {user?.email}
                    </Typography>
                  </Box>
                </MenuItem>
                <Divider />
                <MenuItem component={Link} href="/profile" onClick={handleMenuClose}>
                  Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <Logout sx={{ mr: 1, fontSize: 18 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : null}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
