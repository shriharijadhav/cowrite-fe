'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, CircularProgress, Typography, useTheme } from '@mui/material';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import { useCreateDocumentMutation } from '@/store/api';

function NewDocumentPageContent() {
  const router = useRouter();
  const theme = useTheme();
  const [createDocument, { isLoading }] = useCreateDocumentMutation();

  useEffect(() => {
    // Create new document using RTK Query
    const createNewDocument = async () => {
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
        
        // Redirect to the new document
        router.replace(`/${newDoc.id}`);
      } catch (error) {
        console.error('Failed to create document:', error);
        // Fallback: redirect with generated ID
        const fallbackId = `doc-${Date.now()}`;
        router.replace(`/${fallbackId}`);
      }
    };

    createNewDocument();
  }, [router, createDocument]);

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
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={40} sx={{ mb: 2 }} />
            <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
              Creating new document...
            </Typography>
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

