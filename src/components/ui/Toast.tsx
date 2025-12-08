import { Snackbar, Alert, AlertProps, SnackbarOrigin } from '@mui/material';

export type SnackbarType = 'success' | 'error' | 'info' | 'warning';

interface SnackbarComponentProps {
  message: string;
  type?: SnackbarType;
  open: boolean;
  onClose: () => void;
  autoHideDuration?: number | null;
  anchorOrigin?: SnackbarOrigin;
}

/**
 * Reusable Snackbar component with type-based styling
 * 
 * Best practices:
 * - Bottom-center for general notifications (default)
 * - Bottom-right for non-critical updates
 * - Success: Green (confirms actions)
 * - Error: Red (critical issues)
 * - Info: Blue (informational messages)
 * - Warning: Orange/Yellow (warnings)
 * 
 * @example
 * <SnackbarComponent
 *   message="Document saved successfully!"
 *   type="success"
 *   open={isOpen}
 *   onClose={handleClose}
 * />
 */
export default function SnackbarComponent({
  message,
  type = 'info',
  open,
  onClose,
  autoHideDuration = 6000,
  anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
}: SnackbarComponentProps) {
  const severity: AlertProps['severity'] = 
    type === 'success' ? 'success' : 
    type === 'error' ? 'error' : 
    type === 'warning' ? 'warning' : 
    'info';

  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={anchorOrigin}
    >
      <Alert 
        onClose={onClose} 
        severity={severity} 
        sx={{ width: '100%' }}
        variant="filled"
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
