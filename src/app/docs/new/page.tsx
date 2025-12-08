'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Box, CircularProgress, Typography, useTheme, Alert } from '@mui/material';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import { useCreateDocumentMutation } from '@/store/api';

function NewDocumentPageContent() {
  const router = useRouter();
  const theme = useTheme();
  const [createDocument, { isLoading, error: createError }] = useCreateDocumentMutation();
  const hasCreatedRef = useRef(false); // Prevent double execution

  useEffect(() => {
    // Prevent double execution (React StrictMode in development)
    if (hasCreatedRef.current) {
      return;
    }

    // Create new document using RTK Query
    const createNewDocument = async () => {
      hasCreatedRef.current = true; // Mark as started
      
      try {
        const newDoc = await createDocument({
          title: 'Untitled Document',
          content: {
            type: 'doc',
            content: [
              {
                type: 'paragraph',
              },
            ],
          },
        }).unwrap();
        
        // Verify we got a valid document ID
        if (!newDoc?.id) {
          console.error('Invalid document response:', newDoc);
          throw new Error('Invalid document response: missing ID');
        }
        
        // Small delay to ensure state is updated
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Redirect to the new document
        router.replace(`/${newDoc.id}`);
      } catch (error: any) {
        console.error('Failed to create document:', error);
        
        // Log detailed error for debugging
        if (error?.data) {
          console.error('Error data:', error.data);
        }
        if (error?.status) {
          console.error('Error status:', error.status);
        }
        
        // Reset flag so user can try again
        hasCreatedRef.current = false;
        
        // Don't redirect immediately - show error in UI
        // User can click "Try Again" or navigate away
      }
    };

    createNewDocument();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - only run once on mount

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.background.default,
        overflow: 'hidden',
      }}
    >
      <Header showAuth={false} />
      
      <Box 
        sx={{ 
          display: 'flex', 
          flex: 1, 
          overflow: 'hidden',
          minHeight: 0,
        }}
      >
        <Sidebar />
        
        <Box 
          component="main" 
          sx={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'auto',
            minWidth: 0,
          }}
        >
          <Box sx={{ textAlign: 'center', maxWidth: 400, mx: 'auto', px: 2 }}>
            {createError ? (
              <>
                <Alert 
                  severity="error" 
                  sx={{ mb: 3, textAlign: 'left' }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Failed to create document
                  </Typography>
                  <Typography variant="caption">
                    {createError && 'data' in createError && (createError.data as any)?.message
                      ? (createError.data as any).message
                      : 'An unexpected error occurred. Please try again.'}
                  </Typography>
                </Alert>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: theme.palette.text.secondary,
                    mb: 2,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                  onClick={() => router.push('/docs')}
                >
                  Go back to Documents
                </Typography>
              </>
            ) : (
              <>
                <CircularProgress size={40} sx={{ mb: 2 }} />
                <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
                  Creating new document...
                </Typography>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function NewDocumentPage() {
  return (
    <ProtectedRoute>
      <NewDocumentPageContent />
    </ProtectedRoute>
  );
}

