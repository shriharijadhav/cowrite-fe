'use client';

import { useState, useMemo } from 'react';
import { Box, Container, useTheme, CircularProgress, Alert, Skeleton } from '@mui/material';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DocumentHeader from '@/components/docs/DocumentHeader';
import StatsSection from '@/components/docs/StatsSection';
import SearchBar from '@/components/docs/SearchBar';
import ViewToggle from '@/components/docs/ViewToggle';
import DocumentsGrid from '@/components/docs/DocumentsGrid';
import DocumentsList from '@/components/docs/DocumentsList';
import EmptyState from '@/components/docs/EmptyState';
import { useGetDocumentsQuery, useDeleteDocumentMutation } from '@/store/api';
import { Document, ViewMode } from '@/types/docs.types';
import { formatTimeAgo, isRecent } from '@/utils/date';

function DocsDashboardPageContent() {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  // Fetch documents from API
  const { 
    data: documents = [], 
    isLoading, 
    isError, 
    error,
    refetch 
  } = useGetDocumentsQuery();

  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

  // Format documents with time ago and filter by search
  const formattedDocuments = useMemo(() => {
    return documents.map((doc) => ({
      ...doc,
      updatedAt: formatTimeAgo(doc.updatedAt),
    }));
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    if (!searchQuery.trim()) {
      return formattedDocuments;
    }
    return formattedDocuments.filter((doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [formattedDocuments, searchQuery]);

  // Calculate stats from real data
  const stats = useMemo(() => {
    const totalDocuments = documents.length;
    const recentDocuments = documents.filter((doc) => isRecent(doc.updatedAt)).length;
    return { totalDocuments, recentDocuments };
  }, [documents]);

  const handleMoreClick = (document: Document) => {
    // TODO: Implement document menu actions
    console.log('More options for:', document.title);
  };

  const handleDelete = async (documentId: string) => {
    try {
      await deleteDocument({ id: documentId }).unwrap();
      // Document will be removed from list automatically via cache invalidation
    } catch (err: any) {
      const errorMessage =
        err?.data?.message ||
        err?.message ||
        'Failed to delete document. Please try again.';
      console.error('Delete error:', errorMessage);
      // You can add a toast notification here if needed
    }
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Skeleton variant="rectangular" height={60} sx={{ mb: 2, borderRadius: 1 }} />
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Skeleton variant="rectangular" width={200} height={100} sx={{ borderRadius: 1 }} />
          <Skeleton variant="rectangular" width={200} height={100} sx={{ borderRadius: 1 }} />
        </Box>
        <Skeleton variant="rectangular" height={50} sx={{ borderRadius: 1 }} />
      </Box>
      {viewMode === 'grid' ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 3 }}>
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
          ))}
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={80} sx={{ borderRadius: 2 }} />
          ))}
        </Box>
      )}
    </Box>
  );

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
          minHeight: 0, // Important for flex children
        }}
      >
        <Sidebar documents={formattedDocuments} />
        
        <Box 
          component="main" 
          sx={{ 
            flex: 1, 
            p: { xs: 1.5, sm: 2, md: 3, lg: 4 },
            overflow: 'auto',
            minWidth: 0, // Prevents flex item from overflowing
          }}
        >
          <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2 } }}>
            <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
              <DocumentHeader />
              
              {isLoading ? (
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Skeleton variant="rectangular" width={200} height={100} sx={{ borderRadius: 1 }} />
                  <Skeleton variant="rectangular" width={200} height={100} sx={{ borderRadius: 1 }} />
                </Box>
              ) : (
                <StatsSection 
                  totalDocuments={stats.totalDocuments}
                  recentDocuments={stats.recentDocuments}
                />
              )}

              <Box 
                sx={{ 
                  display: 'flex', 
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 1.5, sm: 2 }, 
                  alignItems: { xs: 'stretch', sm: 'center' }, 
                  mb: { xs: 2, sm: 3 },
                }}
              >
                <SearchBar 
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
                <Box sx={{ alignSelf: { xs: 'flex-end', sm: 'auto' } }}>
                  <ViewToggle 
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                  />
                </Box>
              </Box>
            </Box>

            {isLoading ? (
              <LoadingSkeleton />
            ) : isError ? (
              <Alert 
                severity="error" 
                sx={{ mb: 3 }}
                action={
                  <Box
                    component="button"
                    onClick={() => refetch()}
                    sx={{
                      background: 'none',
                      border: 'none',
                      color: theme.palette.error.main,
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '0.875rem',
                    }}
                  >
                    Retry
                  </Box>
                }
              >
                Failed to load documents. {error && 'data' in error ? (error.data as any)?.message || 'Please try again.' : 'Please try again.'}
              </Alert>
            ) : filteredDocuments.length > 0 ? (
              viewMode === 'grid' ? (
                <DocumentsGrid documents={filteredDocuments} onDelete={handleDelete} />
              ) : (
                <DocumentsList 
                  documents={filteredDocuments}
                  onMoreClick={handleMoreClick}
                  onDelete={handleDelete}
                />
              )
            ) : (
              <EmptyState searchQuery={searchQuery} />
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  );
}

export default function DocsDashboardPage() {
  return (
    <ProtectedRoute>
      <DocsDashboardPageContent />
    </ProtectedRoute>
  );
}
