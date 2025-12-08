'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  useTheme,
  alpha,
} from '@mui/material';
import { Warning, Delete } from '@mui/icons-material';

interface DeleteDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  documentTitle: string;
  isLoading?: boolean;
}

export default function DeleteDocumentDialog({
  open,
  onClose,
  onConfirm,
  documentTitle,
  isLoading = false,
}: DeleteDocumentDialogProps) {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
            <Warning sx={{ fontSize: 24 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Delete Document
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" sx={{ mb: 2, color: theme.palette.text.primary }}>
          This document will be moved to trash. You can restore it within 7 days, after which it will be permanently deleted.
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
            {documentTitle}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          onClick={onClose}
          disabled={isLoading}
          sx={{
            textTransform: 'none',
            px: 2,
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          disabled={isLoading}
          startIcon={<Delete />}
          sx={{
            textTransform: 'none',
            px: 2.5,
          }}
        >
          {isLoading ? 'Moving to trash...' : 'Move to Trash'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

