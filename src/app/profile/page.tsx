'use client';

import { useState } from 'react';
import { Box, Container, Typography, Paper, Avatar, TextField, useTheme } from '@mui/material';
import Header from '@/components/layout/Header';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Button from '@/components/ui/Button';

function ProfilePageContent() {
  const theme = useTheme();
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [bio, setBio] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsEditing(false);
    }, 1000);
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
          p: { xs: 2, sm: 3, md: 4 },
          overflow: 'auto',
        }}
      >
        <Container maxWidth="md" sx={{ px: { xs: 1, sm: 2 } }}>
          <Typography 
            variant="h2" 
            sx={{ 
              mb: 1, 
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.25rem' },
            }}
          >
            Profile Settings
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              mb: { xs: 3, sm: 4 }, 
              color: theme.palette.text.secondary,
              fontSize: { xs: '0.875rem', sm: '1rem' },
            }}
          >
            Manage your account information and preferences
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3, md: 4 },
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
              mb: { xs: 2, sm: 3 },
            }}
          >
            <Box sx={{ mb: { xs: 3, sm: 4 } }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mb: { xs: 1.5, sm: 2 }, 
                  fontWeight: 600,
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                }}
              >
                Profile Picture
              </Typography>
              <Box 
                sx={{ 
                  display: 'flex', 
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  gap: { xs: 1.5, sm: 2 },
                }}
              >
                <Avatar
                  sx={{
                    width: { xs: 64, sm: 80 },
                    height: { xs: 64, sm: 80 },
                    bgcolor: theme.palette.primary.main,
                    fontSize: { xs: '1.5rem', sm: '2rem' },
                  }}
                >
                  {name.charAt(0).toUpperCase()}
                </Avatar>
                <Button variant="outline" size="sm" sx={{ width: { xs: '100%', sm: 'auto' } }}>
                  Change Photo
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={!isEditing}
                fullWidth
              />

              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={!isEditing}
                fullWidth
              />

              <TextField
                label="Bio"
                multiline
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                disabled={!isEditing}
                placeholder="Tell us about yourself..."
                fullWidth
              />

              <Box
                sx={{
                  display: 'flex',
                  visibility: isEditing ? 'visible' : 'hidden',
                  backgroundColor: 'red',
                  flexDirection: { xs: 'column-reverse', sm: 'row' },
                  justifyContent: 'flex-end',
                  gap: 2,
                  pt: 3,
                  borderTop: `1px solid ${theme.palette.divider}`,
                }}
              >
                {isEditing ? (
                  <>
                    <Button variant="outline" onClick={() => setIsEditing(false)} disabled={isSaving}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSave} disabled={isSaving}>
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </>
                ) : (
                  <Button variant="primary" onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </Button>
                )}
              </Box>
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3, md: 4 },
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Typography variant="h3" sx={{ mb: 3, fontWeight: 600 }}>
              Account Settings
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 2,
                  borderBottom: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Change Password
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    Update your password to keep your account secure
                  </Typography>
                </Box>
                <Button variant="outline" size="sm">
                  Change
                </Button>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 2,
                }}
              >
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Delete Account
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    Permanently delete your account and all data
                  </Typography>
                </Box>
                <Button variant="outline" size="sm" sx={{ color: theme.palette.error.main }}>
                  Delete
                </Button>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfilePageContent />
    </ProtectedRoute>
  );
}
