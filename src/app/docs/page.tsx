'use client';

import { useState } from 'react';
import { Box, Container, useTheme } from '@mui/material';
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
import { Document, ViewMode } from '@/types/docs.types';

function DocsDashboardPageContent() {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const documents: Document[] = [
    { id: '1', title: 'Getting Started Guide', updatedAt: '2 hours ago', author: 'You', category: 'Guide' },
    { id: '2', title: 'Project Notes', updatedAt: '1 day ago', author: 'You', category: 'Notes' },
    { id: '3', title: 'Meeting Minutes', updatedAt: '3 days ago', author: 'You', category: 'Meeting' },
    { id: '4', title: 'Team Collaboration', updatedAt: '1 week ago', author: 'You', category: 'Project' },
  ];

  const filteredDocuments = documents.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalDocuments = documents.length;
  const recentDocuments = documents.filter((doc) => 
    doc.updatedAt.includes('hour') || doc.updatedAt.includes('day')
  ).length;

  const handleMoreClick = (document: Document) => {
    // TODO: Implement document menu actions
    console.log('More options for:', document.title);
  };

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
        <Sidebar documents={documents} />
        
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
              
              <StatsSection 
                totalDocuments={totalDocuments}
                recentDocuments={recentDocuments}
              />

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

            {filteredDocuments.length > 0 ? (
              viewMode === 'grid' ? (
                <DocumentsGrid documents={filteredDocuments} />
              ) : (
                <DocumentsList 
                  documents={filteredDocuments}
                  onMoreClick={handleMoreClick}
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
