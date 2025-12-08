'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Container, Paper, TextField, Typography, useTheme, alpha, Alert, Button, Chip, Avatar, AvatarGroup, Tooltip } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import HomeIcon from '@mui/icons-material/Home';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PersonIcon from '@mui/icons-material/Person';
import WarningIcon from '@mui/icons-material/Warning';
import ShareIcon from '@mui/icons-material/Share';
import DeleteIcon from '@mui/icons-material/Delete';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import TipTapEditor from '@/components/editor/TipTapEditor';
import EditorToolbar from '@/components/editor/EditorToolbar';
import ShareDocumentModal from '@/components/docs/ShareDocumentModal';
import DeleteDocumentDialog from '@/components/docs/DeleteDocumentDialog';
import SnackbarComponent from '@/components/ui/Toast';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TypographyExtension from '@tiptap/extension-typography';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useUpdateDocumentMutation, useCreateDocumentMutation, useGetDocumentQuery, useDeleteDocumentMutation } from '@/store/api';
import { DocumentContent } from '@/types/editor.types';

function DocumentEditorPageContent() {
  const theme = useTheme();
  const params = useParams();
  const router = useRouter();
  const documentId = params.id as string;
  
  const [title, setTitle] = useState('Untitled Document');
  const [showSavedMessage, setShowSavedMessage] = useState(false);
  const [createdDocumentId, setCreatedDocumentId] = useState<string | null>(null); // Track created document ID for new docs
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  // RTK Query hooks
  const [updateDocument, { isLoading: isSaving }] = useUpdateDocumentMutation();
  const [createDocument, { isLoading: isCreating }] = useCreateDocumentMutation();
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();
  // Only fetch document if it's not a temporary ID (new documents have doc-timestamp format)
  const isNewDocument = documentId.startsWith('doc-') && /^doc-\d+$/.test(documentId);
  // Use created document ID if available, otherwise use the current documentId
  const actualDocumentId = createdDocumentId || documentId;
  const { 
    data: document, 
    isLoading: isLoadingDocument,
    error: documentError,
    isError: isDocumentError,
  } = useGetDocumentQuery(documentId, {
    skip: isNewDocument, // Skip fetching for new documents
  });
  
  // Get permission info (MUST be before useEditor to avoid "Cannot access before initialization" error)
  const permissions = document?.permissions;
  // Compute permission values immediately to avoid temporal dead zone issues
  const canEdit = permissions?.canEdit ?? true; // Default to true for new documents
  const canDelete = permissions?.canDelete ?? true;
  const isViewer = permissions?.role === 'viewer';
  const isOwner = permissions?.isOwner ?? true;
  const userRole = permissions?.role || 'owner';
  
  // Compute editable state before useEditor
  const isEditable = canEdit && !isViewer;
  
  // Use refs to store save function and title for use in editor's onUpdate callback
  const saveRef = useRef<((content: DocumentContent, docTitle: string) => void) | null>(null);
  const titleRef = useRef<string>(title);
  const isInitialLoadRef = useRef<boolean>(true); // Track if we're in initial load phase
  const isCreatingRef = useRef<boolean>(false); // Track if we're currently creating a document
  
  // Update title ref when title changes
  useEffect(() => {
    titleRef.current = title;
  }, [title]);

  // Hide "Saved" message after 2 seconds
  useEffect(() => {
    if (showSavedMessage) {
      const timer = setTimeout(() => {
        setShowSavedMessage(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSavedMessage]);
  
  // Initialize editor
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        bulletList: {
          HTMLAttributes: {
            class: 'tiptap-bullet-list',
          },
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          HTMLAttributes: {
            class: 'tiptap-ordered-list',
          },
          keepMarks: true,
          keepAttributes: false,
        },
        codeBlock: {
          HTMLAttributes: {
            class: 'tiptap-code-block',
          },
        },
        blockquote: {
          HTMLAttributes: {
            class: 'tiptap-blockquote',
          },
        },
      }),
      Placeholder.configure({
        placeholder: 'Start writing...',
        emptyEditorClass: 'tiptap-is-empty',
      }),
      TypographyExtension,
    ],
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
        },
      ],
    },
    immediatelyRender: false, // Prevent SSR issues
    editable: isEditable, // Make editor read-only for viewers
    onUpdate: ({ editor }) => {
      // Only save if not in initial load phase and editor is editable
      if (isEditable && saveRef.current && !isInitialLoadRef.current) {
        const content = editor.getJSON() as DocumentContent;
        saveRef.current(content, titleRef.current);
      }
    },
    editorProps: {
      attributes: {
        class: 'tiptap-editor',
        'data-theme': theme.palette.mode,
      },
    },
  });

  // Auto-save handler using RTK Query
  const handleSave = useCallback(async (content: DocumentContent, docTitle: string) => {
    try {
      // For new documents, create first, then update
      if (isNewDocument && !createdDocumentId && !isCreatingRef.current) {
        // Prevent concurrent creates
        isCreatingRef.current = true;
        
        try {
          const newDoc = await createDocument({
            title: docTitle || 'Untitled Document',
            content,
          }).unwrap();
          
          // Store the created document ID
          setCreatedDocumentId(newDoc.id);
          
          // Navigate to the real document ID
          router.replace(`/${newDoc.id}`);
          
          setShowSavedMessage(true);
        } finally {
          isCreatingRef.current = false;
        }
      } else if (!isNewDocument || createdDocumentId) {
        // Update existing document (either existing or newly created)
        await updateDocument({
          id: actualDocumentId,
          title: docTitle,
          content,
        }).unwrap();
        
        setShowSavedMessage(true);
      }
    } catch (error: any) {
      // Improved error handling with better error messages
      let errorMessage = 'Failed to save document';
      
      if (error) {
        // RTK Query error structure
        if ('status' in error) {
          const status = error.status;
          const errorData = 'data' in error ? error.data : null;
          
          if (status === 404) {
            errorMessage = 'Document not found. It may have been deleted.';
          } else if (status === 403) {
            errorMessage = 'You do not have permission to save this document.';
          } else if (status === 401) {
            errorMessage = 'Authentication required. Please log in again.';
          } else if (errorData && typeof errorData === 'object' && 'message' in errorData) {
            errorMessage = errorData.message as string;
          } else {
            errorMessage = `Failed to save document (${status})`;
          }
        } else if (error instanceof Error) {
          errorMessage = error.message || errorMessage;
        } else if (typeof error === 'string') {
          errorMessage = error;
        }
      }
      
      console.error('Failed to save document:', {
        message: errorMessage,
        error,
        documentId: actualDocumentId,
        isNewDocument,
        hasCreatedId: !!createdDocumentId,
      });
      
      // Optionally show user-friendly error (you can add a toast notification here)
      // For now, we'll just log it
    }
  }, [isNewDocument, createdDocumentId, actualDocumentId, createDocument, updateDocument, router]);

  const { save } = useAutoSave({
    onSave: handleSave,
    debounceMs: 2000,
    enabled: true,
  });

  // Update save ref when save function is available
  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  // Handle title changes
  const handleTitleChange = useCallback((newTitle: string) => {
    setTitle(newTitle);
    if (editor) {
      const content = editor.getJSON() as DocumentContent;
      save(content, newTitle);
    }
  }, [editor, save]);

  const handleDelete = async () => {
    if (!document || isNewDocument) return;
    
    try {
      await deleteDocument({ id: document.id }).unwrap();
      // Navigate to docs page after successful deletion
      router.push('/docs');
    } catch (err: any) {
      const errorMessage =
        err?.data?.message ||
        err?.message ||
        'Failed to delete document. Please try again.';
      console.error('Delete error:', errorMessage);
      // You can add a toast notification here if needed
    }
  };

  // Load document on mount
  useEffect(() => {
    if (document && editor) {
      // Prevent saves during initial content load
      isInitialLoadRef.current = true;
      
      setTitle(document.title);
      if (document.content) {
        editor.commands.setContent(document.content);
      }
      // Update editor editable state based on permissions
      editor.setEditable(isEditable);
      
      // Enable auto-save after initial load is complete
      // Use setTimeout to ensure setContent has finished
      setTimeout(() => {
        isInitialLoadRef.current = false;
      }, 100);
    } else if (isNewDocument && editor) {
      // For new documents, enable auto-save immediately after editor is ready
      setTimeout(() => {
        isInitialLoadRef.current = false;
      }, 100);
    }
  }, [document, editor, isEditable, isNewDocument]);

  // Handle errors - 404 (not found) or 403 (forbidden)
  if (isDocumentError && !isNewDocument) {
    const errorStatus = 'status' in documentError ? documentError.status : null;
    const is404 = errorStatus === 404;
    const is403 = errorStatus === 403;
    
    // Handle 403 - Access Denied
    if (is403) {
      const errorMessage = 'data' in documentError && documentError.data 
        ? (documentError.data as any)?.message || 'You do not have permission to access this document.'
        : 'You do not have permission to access this document.';
      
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
                p: { xs: 2, sm: 4 },
                overflow: 'auto',
                minWidth: 0,
              }}
            >
              <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    mb: 4,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 120,
                      height: 120,
                      borderRadius: '50%',
                      backgroundColor: alpha(theme.palette.warning.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DescriptionIcon 
                      sx={{ 
                        fontSize: 60, 
                        color: theme.palette.warning.main,
                      }} 
                    />
                  </Box>
                </Box>

                <Typography 
                  variant="h4" 
                  sx={{ 
                    mb: 2,
                    fontWeight: 700,
                    fontSize: { xs: '1.5rem', sm: '2rem' },
                  }}
                >
                  Access Denied
                </Typography>

                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4,
                    color: theme.palette.text.secondary,
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                  }}
                >
                  {errorMessage}
                </Typography>

                <Alert 
                  severity="warning" 
                  sx={{ 
                    mb: 3,
                    textAlign: 'left',
                  }}
                >
                  You need permission from the document owner to view or edit this document.
                </Alert>

                <Box 
                  sx={{ 
                    display: 'flex', 
                    gap: 2, 
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <Button
                    variant="contained"
                    startIcon={<DescriptionIcon />}
                    onClick={() => router.push('/docs')}
                    sx={{
                      px: 3,
                      py: 1.5,
                    }}
                  >
                    Go to Documents
                  </Button>
                  
                  <Button
                    variant="outlined"
                    startIcon={<HomeIcon />}
                    onClick={() => router.push('/')}
                    sx={{
                      px: 3,
                      py: 1.5,
                    }}
                  >
                    Go Home
                  </Button>
                </Box>
              </Container>
            </Box>
          </Box>
        </Box>
      );
    }
  }

  // Handle 404 - Document Not Found
  if (isDocumentError && !isNewDocument) {
    const errorStatus = 'status' in documentError ? documentError.status : null;
    const is404 = errorStatus === 404;
    
    if (is404) {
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
                p: { xs: 2, sm: 4 },
                overflow: 'auto',
                minWidth: 0,
              }}
            >
              <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    mb: 4,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 120,
                      height: 120,
                      borderRadius: '50%',
                      backgroundColor: alpha(theme.palette.error.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DescriptionIcon 
                      sx={{ 
                        fontSize: 60, 
                        color: theme.palette.error.main,
                      }} 
                    />
                  </Box>
                </Box>

                <Typography 
                  variant="h4" 
                  sx={{ 
                    mb: 2,
                    fontWeight: 700,
                    fontSize: { xs: '1.5rem', sm: '2rem' },
                  }}
                >
                  Document Not Found
                </Typography>

                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4,
                    color: theme.palette.text.secondary,
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                  }}
                >
                  This document may have been deleted or moved. 
                  You can return to your documents or create a new one.
                </Typography>

                <Alert 
                  severity="info" 
                  sx={{ 
                    mb: 3,
                    textAlign: 'left',
                  }}
                >
                  The document you're looking for doesn't exist or has been removed.
                </Alert>

                <Box 
                  sx={{ 
                    display: 'flex', 
                    gap: 2, 
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <Button
                    variant="contained"
                    startIcon={<DescriptionIcon />}
                    onClick={() => router.push('/docs')}
                    sx={{
                      px: 3,
                      py: 1.5,
                    }}
                  >
                    Go to Documents
                  </Button>
                  
                  <Button
                    variant="outlined"
                    startIcon={<HomeIcon />}
                    onClick={() => router.push('/')}
                    sx={{
                      px: 3,
                      py: 1.5,
                    }}
                  >
                    Go Home
                  </Button>
                </Box>
              </Container>
            </Box>
          </Box>
        </Box>
      );
    }
  }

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
        <Sidebar />
        
        <Box 
          component="main" 
          sx={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'auto',
            minWidth: 0,
          }}
        >
          {/* Toolbar */}
          <Paper
            elevation={0}
            sx={{
              borderBottom: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
              borderRadius: 0,
              position: 'sticky',
              top: 0,
              zIndex: 10,
            }}
          >
            {/* Permission Indicator */}
            {!isNewDocument && document && (
              <Box
                sx={{
                  px: { xs: 1, sm: 2 },
                  py: 1,
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: alpha(theme.palette.background.default, 0.5),
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                  {isViewer && (
                    <Tooltip
                      title="You have read-only access. You can view this document but cannot edit, delete, or share it."
                      arrow
                      placement="top"
                    >
                      <Chip
                        icon={<VisibilityIcon sx={{ fontSize: 16 }} />}
                        label="View Only"
                        size="small"
                        color="info"
                        sx={{ fontSize: '0.75rem', cursor: 'help' }}
                      />
                    </Tooltip>
                  )}
                  {userRole === 'editor' && (
                    <Tooltip
                      title="You can view and edit this document. You cannot delete it or change sharing settings."
                      arrow
                      placement="top"
                    >
                      <Chip
                        icon={<EditIcon sx={{ fontSize: 16 }} />}
                        label="Editor"
                        size="small"
                        color="primary"
                        sx={{ fontSize: '0.75rem', cursor: 'help' }}
                      />
                    </Tooltip>
                  )}
                  {isOwner && (
                    <Tooltip
                      title="You are the owner of this document. You have full control: view, edit, delete, and share."
                      arrow
                      placement="top"
                    >
                      <Chip
                        icon={<PersonIcon sx={{ fontSize: 16 }} />}
                        label="Owner"
                        size="small"
                        color="success"
                        sx={{ fontSize: '0.75rem', cursor: 'help' }}
                      />
                    </Tooltip>
                  )}

                  {/* Shared Users */}
                  {!isNewDocument && document?.sharedUsers && document.sharedUsers.length > 0 && (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        ml: 2,
                        pl: 2,
                        borderLeft: `1px solid ${theme.palette.divider}`,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontSize: '0.7rem',
                          fontWeight: 500,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Shared with:
                      </Typography>
                      <AvatarGroup
                        max={3}
                        sx={{
                          '& .MuiAvatar-root': {
                            width: 32,
                            height: 32,
                            fontSize: '0.75rem',
                            border: `2px solid ${theme.palette.background.paper}`,
                            backgroundColor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                            '&:hover': {
                              zIndex: 10,
                              transform: 'scale(1.1)',
                              transition: 'transform 0.2s',
                            },
                          },
                          '& .MuiAvatarGroup-avatar': {
                            backgroundColor: theme.palette.grey[600],
                            color: theme.palette.common.white,
                            fontSize: '0.7rem',
                            fontWeight: 600,
                          },
                        }}
                      >
                        {document.sharedUsers.map((user, index) => {
                          // Generate initials from firstName and lastName
                          const firstInitial = user.name?.[0]?.toUpperCase() || user.email[0]?.toUpperCase() || '?';
                          const lastInitial = user.name?.split(' ').length > 1 
                            ? user.name.split(' ')[1][0]?.toUpperCase() 
                            : '';
                          const initials = (firstInitial + lastInitial).slice(0, 2);
                          
                          const roleLabel = user.role === 'editor' ? 'Editor' : user.role === 'viewer' ? 'Viewer' : 'Owner';
                          
                          return (
                            <Tooltip
                              key={user.id}
                              title={`${user.name || 'Unknown'}${user.email ? ` (${user.email})` : ''} - ${roleLabel}`}
                              arrow
                              placement="top"
                            >
                              <Avatar
                                sx={{
                                  backgroundColor: theme.palette.primary.main,
                                  color: theme.palette.primary.contrastText,
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                  position: 'relative',
                                  zIndex: index + 1, // Later avatars have higher z-index to overlap previous ones
                                }}
                              >
                                {initials}
                              </Avatar>
                            </Tooltip>
                          );
                        })}
                      </AvatarGroup>
                    </Box>
                  )}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {isOwner && permissions?.canShare && (
                    <>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ShareIcon sx={{ fontSize: 16 }} />}
                        onClick={() => setShareModalOpen(true)}
                        sx={{
                          fontSize: '0.75rem',
                          py: 0.5,
                          px: 1.5,
                          textTransform: 'none',
                        }}
                      >
                        Share
                      </Button>
                      {permissions?.canDelete && (
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          startIcon={<DeleteIcon sx={{ fontSize: 16 }} />}
                          onClick={() => setDeleteDialogOpen(true)}
                          sx={{
                            fontSize: '0.75rem',
                            py: 0.5,
                            px: 1.5,
                            textTransform: 'none',
                          }}
                        >
                          Delete
                        </Button>
                      )}
                    </>
                  )}
                  {!isOwner && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: theme.palette.text.secondary,
                        fontSize: '0.7rem',
                      }}
                    >
                      Owned by {document.author}
                    </Typography>
                  )}
                </Box>
              </Box>
            )}

            {/* Expiry Warning */}
            {!isNewDocument && document && permissions?.expiresAt && (
              <Box
                sx={{
                  px: { xs: 1, sm: 2 },
                  py: 1,
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  backgroundColor: alpha(theme.palette.warning.main, 0.1),
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <WarningIcon sx={{ fontSize: 16, color: theme.palette.warning.main }} />
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.warning.main,
                    fontSize: '0.75rem',
                    fontWeight: 500,
                  }}
                >
                  Your access expires on{' '}
                  {new Date(permissions.expiresAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
              </Box>
            )}
            
            <EditorToolbar editor={editor} disabled={!canEdit || isViewer} />
          </Paper>


          {/* Editor Area */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 2, sm: 3, md: 4 },
              backgroundColor: theme.palette.mode === 'light' ? '#F9FAFB' : '#111827',
            }}
          >
            <Container maxWidth="md" sx={{ px: { xs: 0, sm: 2 } }}>
              {/* Document Title */}
              <TextField
                fullWidth
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Untitled Document"
                variant="standard"
                disabled={!canEdit}
                sx={{
                  mb: 2,
                  '& .MuiInputBase-input': {
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    fontWeight: 700,
                    py: 1,
                    color: theme.palette.text.primary,
                    '&:disabled': {
                      color: theme.palette.text.primary,
                      WebkitTextFillColor: theme.palette.text.primary,
                    },
                  },
                  '& .MuiInput-underline:before': {
                    borderBottom: 'none',
                  },
                  '& .MuiInput-underline:hover:before': {
                    borderBottom: 'none',
                  },
                  '& .MuiInput-underline:after': {
                    borderBottom: canEdit ? `2px solid ${theme.palette.primary.main}` : 'none',
                  },
                }}
              />

              {/* TipTap Editor */}
              <Paper
                elevation={0}
                sx={{
                  minHeight: { xs: '400px', sm: '500px' },
                  p: { xs: 2, sm: 3, md: 4 },
                  backgroundColor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 2,
                  ...(!canEdit && {
                    opacity: 0.9,
                    cursor: 'not-allowed',
                  }),
                }}
              >
                <TipTapEditor editor={editor} editable={canEdit} />
              </Paper>

              {/* Presence Indicators */}
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Active users:
                </Typography>
                <Box sx={{ display: 'flex', gap: -1 }}>
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: theme.palette.primary.main,
                      border: `2px solid ${theme.palette.background.paper}`,
                    }}
                  />
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: theme.palette.success.main,
                      border: `2px solid ${theme.palette.background.paper}`,
                      ml: -1,
                    }}
                  />
                </Box>
              </Box>
            </Container>
          </Box>
        </Box>
      </Box>

      {/* Share Document Modal */}
      {!isNewDocument && document && (
        <ShareDocumentModal
          open={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          documentId={documentId}
          documentTitle={title}
        />
      )}

      {/* Delete Document Dialog */}
      {!isNewDocument && document && isOwner && permissions?.canDelete && (
        <DeleteDocumentDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          onConfirm={handleDelete}
          documentTitle={title}
          isLoading={isDeleting}
        />
      )}

      {/* Save Status Snackbar */}
      <SnackbarComponent
        message={(isSaving || isCreating) ? 'Saving...' : 'Saved'}
        type={(isSaving || isCreating) ? 'info' : 'success'}
        open={isSaving || isCreating || showSavedMessage}
        onClose={() => {
          if (showSavedMessage) {
            setShowSavedMessage(false);
          }
        }}
        autoHideDuration={(isSaving || isCreating) ? null : 2000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      />
    </Box>
  );
}

export default function DocumentEditorPage() {
  return (
    <ProtectedRoute>
      <DocumentEditorPageContent />
    </ProtectedRoute>
  );
}
