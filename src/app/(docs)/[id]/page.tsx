'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { Box, Container, Paper, TextField, Typography, useTheme, alpha } from '@mui/material';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import TipTapEditor from '@/components/editor/TipTapEditor';
import EditorToolbar from '@/components/editor/EditorToolbar';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TypographyExtension from '@tiptap/extension-typography';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useUpdateDocumentMutation, useGetDocumentQuery } from '@/store/api';
import { DocumentContent } from '@/types/editor.types';

function DocumentEditorPageContent() {
  const theme = useTheme();
  const params = useParams();
  const documentId = params.id as string;
  
  const [title, setTitle] = useState('Untitled Document');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  
  // RTK Query hooks
  const [updateDocument, { isLoading: isSaving }] = useUpdateDocumentMutation();
  // Only fetch document if it's not a temporary ID (new documents have doc-timestamp format)
  const isNewDocument = documentId.startsWith('doc-') && /^doc-\d+$/.test(documentId);
  const { data: document, isLoading: isLoadingDocument } = useGetDocumentQuery(documentId, {
    skip: isNewDocument, // Skip fetching for new documents
  });
  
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
    onUpdate: ({ editor }) => {
      const content = editor.getJSON() as DocumentContent;
      handleContentUpdate(content);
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
      await updateDocument({
        id: documentId,
        title: docTitle,
        content,
      }).unwrap();
      
      setLastSaved(new Date());
    } catch (error) {
      console.error('Failed to save document:', error);
    }
  }, [documentId, updateDocument]);

  const { save } = useAutoSave({
    onSave: handleSave,
    debounceMs: 2000,
    enabled: true,
  });

  // Handle editor content updates
  const handleContentUpdate = useCallback((content: DocumentContent) => {
    save(content, title);
  }, [save, title]);

  // Handle title changes
  const handleTitleChange = useCallback((newTitle: string) => {
    setTitle(newTitle);
    if (editor) {
      const content = editor.getJSON() as DocumentContent;
      save(content, newTitle);
    }
  }, [editor, save]);

  // Load document on mount
  useEffect(() => {
    if (document && editor) {
      setTitle(document.title);
      if (document.content) {
        editor.commands.setContent(document.content);
      }
    }
  }, [document, editor]);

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
            <EditorToolbar editor={editor} />
            
            {/* Save Status */}
            <Box
              sx={{
                px: { xs: 1, sm: 2 },
                py: 0.5,
                borderTop: `1px solid ${theme.palette.divider}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: alpha(theme.palette.background.default, 0.5),
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: theme.palette.text.secondary,
                  fontSize: '0.75rem',
                }}
              >
                {isSaving ? (
                  'Saving...'
                ) : lastSaved ? (
                  `Saved ${lastSaved.toLocaleTimeString()}`
                ) : (
                  'Not saved'
                )}
              </Typography>
            </Box>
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
                sx={{
                  mb: 2,
                  '& .MuiInputBase-input': {
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    fontWeight: 700,
                    py: 1,
                    color: theme.palette.text.primary,
                  },
                  '& .MuiInput-underline:before': {
                    borderBottom: 'none',
                  },
                  '& .MuiInput-underline:hover:before': {
                    borderBottom: 'none',
                  },
                  '& .MuiInput-underline:after': {
                    borderBottom: `2px solid ${theme.palette.primary.main}`,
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
                }}
              >
                <TipTapEditor editor={editor} />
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
