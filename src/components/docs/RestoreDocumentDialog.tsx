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
import { Restore } from '@mui/icons-material';

interface RestoreDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  documentTitle: string;
  isLoading?: boolean;
}

export default function RestoreDocumentDialog({
  open,
  onClose,
  onConfirm,
  documentTitle,
  isLoading = false,
}: RestoreDocumentDialogProps) {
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
              backgroundColor: alpha(theme.palette.success.main, 0.1),
              color: theme.palette.success.main,
            }}
          >
            <Restore sx={{ fontSize: 24 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Restore Document
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" sx={{ mb: 2, color: theme.palette.text.primary }}>
          Are you sure you want to restore this document? It will be moved back to your documents.
        </Typography>
        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            backgroundColor: alpha(theme.palette.primary.main, 0.05),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: theme.palette.primary.main,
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
          color="primary"
          disabled={isLoading}
          startIcon={<Restore />}
          sx={{
            textTransform: 'none',
            px: 2.5,
          }}
        >
          {isLoading ? 'Restoring...' : 'Restore'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

