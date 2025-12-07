import { Snackbar, Alert, AlertProps } from '@mui/material';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({
  message,
  type = 'info',
  isVisible,
  onClose,
}: ToastProps) {
  const severity: AlertProps['severity'] = type === 'success' ? 'success' : 
                                           type === 'error' ? 'error' : 
                                           type === 'warning' ? 'warning' : 'info';

  return (
    <Snackbar
      open={isVisible}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={severity} sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
}
