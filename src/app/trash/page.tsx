'use client';

import { useState, useMemo } from 'react';
import { Box, Container, useTheme, Alert, Skeleton, Button, Typography, Chip, IconButton, Menu, MenuItem, useMediaQuery, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Delete, Restore, MoreVert, DeleteForever, Description, AccessTime, Person } from '@mui/icons-material';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useGetTrashDocumentsQuery, useRestoreDocumentMutation, usePermanentlyDeleteDocumentMutation } from '@/store/api';
import { Document } from '@/types/docs.types';
import { formatTimeAgo } from '@/utils/date';
import RestoreDocumentDialog from '@/components/docs/RestoreDocumentDialog';
import { alpha } from '@mui/material';

function TrashPageContent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [restoreDialogOpen, setRestoreDialogOpen] = useState(false);
  const [permanentDeleteDialogOpen, setPermanentDeleteDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [menuAnchor, setMenuAnchor] = useState<{ el: HTMLElement; doc: Document } | null>(null);

  const { 
    data: documents = [], 
    isLoading, 
    isError, 
    error,
    refetch 
  } = useGetTrashDocumentsQuery();

  const [restoreDocument, { isLoading: isRestoring }] = useRestoreDocumentMutation();
  const [permanentlyDeleteDocument, { isLoading: isPermanentlyDeleting }] = usePermanentlyDeleteDocumentMutation();

  // Calculate days until permanent deletion
  const getDaysUntilPermanentDeletion = (deletedAt: string): number => {
    const deleted = new Date(deletedAt);
    const now = new Date();
    const diffTime = now.getTime() - deleted.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, 7 - diffDays);
  };

  const handleRestore = async () => {
    if (!selectedDocument) return;
    
    try {
      await restoreDocument({ id: selectedDocument.id }).unwrap();
      setRestoreDialogOpen(false);
      setSelectedDocument(null);
    } catch (err: any) {
      console.error('Restore error:', err);
    }
  };

  const handlePermanentDelete = async () => {
    if (!selectedDocument) return;
    
    try {
      await permanentlyDeleteDocument({ id: selectedDocument.id }).unwrap();
      setPermanentDeleteDialogOpen(false);
      setSelectedDocument(null);
    } catch (err: any) {
      console.error('Permanent delete error:', err);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, doc: Document) => {
    event.stopPropagation();
    setMenuAnchor({ el: event.currentTarget, doc });
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const LoadingSkeleton = () => (
    <Box>
      {[1, 2, 3].map((i) => (
        <Box key={i} sx={{ mb: 2, p: 2, border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
          <Skeleton variant="text" width="60%" height={24} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="40%" height={20} />
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
      <Sidebar documents={[]} />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Header />
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                    Trash
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    Documents deleted in the last 7 days. They will be permanently deleted after 7 days.
                  </Typography>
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
                  <Button onClick={() => refetch()} size="small">
                    Retry
                  </Button>
                }
              >
                Failed to load trash. {error && 'data' in error ? (error.data as any)?.message || 'Please try again.' : 'Please try again.'}
              </Alert>
            ) : documents.length === 0 ? (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 8,
                  px: 2,
                }}
              >
                <Delete sx={{ fontSize: 64, color: theme.palette.text.secondary, mb: 2 }} />
                <Typography variant="h6" sx={{ mb: 1, color: theme.palette.text.secondary }}>
                  Trash is empty
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Deleted documents will appear here
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {documents.map((doc) => {
                  const daysLeft = doc.deletedAt ? getDaysUntilPermanentDeletion(doc.deletedAt) : 0;
                  const isExpiringSoon = daysLeft <= 1;
                  
                  return (
                    <Box
                      key={doc.id}
                      sx={{
                        p: 3,
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 2,
                        backgroundColor: theme.palette.background.paper,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        transition: 'all 0.2s',
                        '&:hover': {
                          boxShadow: theme.shadows[2],
                        },
                      }}
                    >
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 1.5,
                          backgroundColor: alpha(theme.palette.error.main, 0.1),
                          color: theme.palette.error.main,
                          flexShrink: 0,
                        }}
                      >
                        <Description sx={{ fontSize: 28 }} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            mb: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {doc.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Person sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
                            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem' }}>
                              {doc.author}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <AccessTime sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
                            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem' }}>
                              Deleted {doc.deletedAt ? formatTimeAgo(doc.deletedAt) : 'recently'}
                            </Typography>
                          </Box>
                          {doc.deletedAt && (
                            <Chip
                              label={daysLeft === 0 ? 'Expiring today' : `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left`}
                              size="small"
                              color={isExpiringSoon ? 'error' : 'warning'}
                              sx={{ fontSize: '0.7rem' }}
                            />
                          )}
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Restore />}
                          onClick={() => {
                            setSelectedDocument(doc);
                            setRestoreDialogOpen(true);
                          }}
                          disabled={isRestoring || isPermanentlyDeleting}
                          sx={{ textTransform: 'none' }}
                        >
                          Restore
                        </Button>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, doc)}
                          sx={{
                            color: theme.palette.text.secondary,
                            '&:hover': {
                              backgroundColor: alpha(theme.palette.action.hover, 0.1),
                            },
                          }}
                        >
                          <MoreVert />
                        </IconButton>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Container>
        </Box>
      </Box>

      {/* Restore Confirmation Dialog */}
      {selectedDocument && (
        <RestoreDocumentDialog
          open={restoreDialogOpen}
          onClose={() => {
            setRestoreDialogOpen(false);
            setSelectedDocument(null);
          }}
          onConfirm={handleRestore}
          documentTitle={selectedDocument.title}
          isLoading={isRestoring}
        />
      )}

      {/* Permanent Delete Confirmation Dialog */}
      {selectedDocument && (
        <Dialog
          open={permanentDeleteDialogOpen}
          onClose={() => {
            setPermanentDeleteDialogOpen(false);
            setSelectedDocument(null);
          }}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 2,
            },
          }}
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  p: 1,
                  borderRadius: 1.5,
                  backgroundColor: alpha(theme.palette.error.main, 0.1),
                  color: theme.palette.error.main,
                }}
              >
                <DeleteForever sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Delete Forever
              </Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ mb: 2, color: theme.palette.text.primary }}>
              Are you sure you want to permanently delete this document? This action cannot be undone and the document will be lost forever.
            </Typography>
            <Box
              sx={{
                p: 2,
                borderRadius: 1.5,
                backgroundColor: alpha(theme.palette.error.main, 0.05),
                border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: theme.palette.error.main,
                  mb: 0.5,
                }}
              >
                Document:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.primary,
                  wordBreak: 'break-word',
                }}
              >
                {selectedDocument.title}
              </Typography>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button
              onClick={() => {
                setPermanentDeleteDialogOpen(false);
                setSelectedDocument(null);
              }}
              disabled={isPermanentlyDeleting}
              sx={{ textTransform: 'none', px: 2 }}
            >
              Cancel
            </Button>
            <Button
              onClick={handlePermanentDelete}
              variant="contained"
              color="error"
              disabled={isPermanentlyDeleting}
              startIcon={<DeleteForever />}
              sx={{ textTransform: 'none', px: 2.5 }}
            >
              {isPermanentlyDeleting ? 'Deleting...' : 'Delete Forever'}
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Menu */}
      <Menu
        anchorEl={menuAnchor?.el}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            if (menuAnchor) {
              setSelectedDocument(menuAnchor.doc);
              setPermanentDeleteDialogOpen(true);
            }
            handleMenuClose();
          }}
          sx={{
            color: theme.palette.error.main,
            '&:hover': {
              backgroundColor: alpha(theme.palette.error.main, 0.1),
            },
          }}
        >
          <DeleteForever sx={{ mr: 1.5, fontSize: 18 }} />
          Delete Forever
        </MenuItem>
      </Menu>
    </Box>
  );
}

export default function TrashPage() {
  return (
    <ProtectedRoute>
      <TrashPageContent />
    </ProtectedRoute>
  );
}

