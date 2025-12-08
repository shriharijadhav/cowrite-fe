'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  useTheme,
  alpha,
  IconButton,
} from '@mui/material';
import { Share, Email, PersonAdd, AccessTime, CalendarToday, Close } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useShareDocumentMutation } from '@/store/api';

interface ShareDocumentModalProps {
  open: boolean;
  onClose: () => void;
  documentId: string;
  documentTitle: string;
}

export default function ShareDocumentModal({
  open,
  onClose,
  documentId,
  documentTitle,
}: ShareDocumentModalProps) {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'viewer' | 'editor'>('viewer');
  const [expiryDateTime, setExpiryDateTime] = useState<Dayjs | null>(null);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [shareDocument, { isLoading }] = useShareDocumentMutation();

  // Convert dayjs to ISO string
  const getExpiresAtISO = (): string | null => {
    if (!expiryDateTime) return null;
    return expiryDateTime.toISOString();
  };

  const handleShare = async () => {
    // Reset states
    setError(null);
    setSuccess(null);

    // Validate email
    if (!email.trim()) {
      setError('Please enter an email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    // Validate expiry if provided
    const expiresAtISO = getExpiresAtISO();
    if (expiresAtISO && expiryDateTime) {
      if (expiryDateTime.isBefore(dayjs())) {
        setError('Expiry date and time must be in the future');
        return;
      }
    }

    try {
      const result = await shareDocument({
        id: documentId,
        email: email.trim().toLowerCase(),
        role,
        expiresAt: expiresAtISO || undefined,
      }).unwrap();

      setSuccess(`Document shared successfully with ${email.trim()}!`);
      setEmail('');
      setRole('viewer');
      setExpiryDateTime(null);
      setDatePickerOpen(false);
      setTimePickerOpen(false);

      // Close modal after 1.5 seconds
      setTimeout(() => {
        onClose();
        setSuccess(null);
      }, 1500);
    } catch (err: any) {
      const errorMessage =
        err?.data?.message ||
        err?.message ||
        'Failed to share document. Please try again.';
      setError(errorMessage);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setEmail('');
      setRole('viewer');
      setExpiryDateTime(null);
      setDatePickerOpen(false);
      setTimePickerOpen(false);
      setError(null);
      setSuccess(null);
      onClose();
    }
  };

  const handleRemoveExpiry = () => {
    setExpiryDateTime(null);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Share sx={{ color: theme.palette.primary.main }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Share Document
          </Typography>
        </Box>
        <Typography
          variant="body2"
          sx={{ color: theme.palette.text.secondary, mt: 0.5 }}
        >
          {documentTitle}
        </Typography>
      </DialogTitle>

      <DialogContent>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            disabled={isLoading}
            InputProps={{
              startAdornment: <Email sx={{ mr: 1, color: theme.palette.text.secondary }} />,
            }}
            helperText="Enter the email address of the person you want to share with"
            error={!!error && error.includes('email')}
          />

          <FormControl fullWidth>
            <InputLabel>Permission Level</InputLabel>
            <Select
              value={role}
              label="Permission Level"
              onChange={(e) => setRole(e.target.value as 'viewer' | 'editor')}
              disabled={isLoading}
            >
              <MenuItem value="viewer">
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Viewer
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                    Can view the document only
                  </Typography>
                </Box>
              </MenuItem>
              <MenuItem value="editor">
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Editor
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                    Can view and edit the document
                  </Typography>
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          {/* Access Expiry Section */}
          <Box
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              backgroundColor: alpha(theme.palette.primary.main, 0.03),
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTime sx={{ fontSize: 20, color: theme.palette.primary.main }} />
                <Typography variant="body2" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                  Access Expiry
                </Typography>
              </Box>
              {expiryDateTime && (
                <IconButton
                  size="small"
                  onClick={handleRemoveExpiry}
                  disabled={isLoading}
                  sx={{
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.error.main, 0.1),
                      color: theme.palette.error.main,
                    },
                  }}
                >
                  <Close sx={{ fontSize: 18 }} />
                </IconButton>
              )}
            </Box>

            {expiryDateTime ? (
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 2,
                    fontSize: '0.875rem',
                  }}
                >
                  Access expires on{' '}
                  <Box component="span" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                    {expiryDateTime.format('MMMM D, YYYY [at] HH:mm')}
                  </Box>
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <DatePicker
                    label="Date"
                    value={expiryDateTime}
                    onChange={(newValue) => {
                      if (newValue) {
                        // Preserve the time when changing date
                        const currentTime = expiryDateTime.format('HH:mm');
                        const [hours, minutes] = currentTime.split(':');
                        setExpiryDateTime(newValue.hour(parseInt(hours)).minute(parseInt(minutes)));
                      } else {
                        setExpiryDateTime(null);
                      }
                    }}
                    minDate={dayjs()}
                    disabled={isLoading}
                    open={datePickerOpen}
                    onOpen={() => setDatePickerOpen(true)}
                    onClose={() => setDatePickerOpen(false)}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: 'small',
                        onClick: () => setDatePickerOpen(true),
                        sx: {
                          '& .MuiInputBase-input': {
                            cursor: 'pointer',
                          },
                        },
                      },
                      openPickerButton: {
                        sx: { color: theme.palette.text.secondary },
                      },
                      popper: {
                        placement: 'top-start',
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [0, -8],
                            },
                          },
                          {
                            name: 'flip',
                            enabled: false, // Prevent flipping
                          },
                        ],
                      },
                    }}
                    openTo="day"
                    format="DD/MM/YYYY"
                  />
                  <TimePicker
                    label="Time (24h)"
                    value={expiryDateTime}
                    onChange={(newValue) => {
                      if (newValue && expiryDateTime) {
                        // Preserve the date when changing time
                        setExpiryDateTime(
                          expiryDateTime
                            .hour(newValue.hour())
                            .minute(newValue.minute())
                            .second(0)
                        );
                      }
                    }}
                    disabled={isLoading}
                    open={timePickerOpen}
                    onOpen={() => setTimePickerOpen(true)}
                    onClose={() => setTimePickerOpen(false)}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: 'small',
                        onClick: () => setTimePickerOpen(true),
                        sx: {
                          '& .MuiInputBase-input': {
                            cursor: 'pointer',
                          },
                        },
                      },
                      openPickerButton: {
                        sx: { color: theme.palette.text.secondary },
                      },
                      popper: {
                        placement: 'top-start',
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [0, -8],
                            },
                          },
                          {
                            name: 'flip',
                            enabled: false, // Prevent flipping
                          },
                        ],
                      },
                    }}
                    format="HH:mm"
                    ampm={false}
                    views={['hours', 'minutes']}
                    openTo="hours"
                    timeSteps={{ hours: 1, minutes: 5 }}
                  />
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 2,
                    fontSize: '0.875rem',
                  }}
                >
                  No expiry date set. Access will not expire.
                </Typography>
                <Button
                  variant="outlined"
                  size="medium"
                  startIcon={<CalendarToday sx={{ fontSize: 18 }} />}
                  onClick={() => {
                    // Set default to 7 days from now at end of day
                    setExpiryDateTime(dayjs().add(7, 'day').endOf('day'));
                  }}
                  disabled={isLoading}
                  sx={{
                    textTransform: 'none',
                    borderRadius: 1.5,
                    px: 2,
                    py: 1,
                  }}
                >
                  Set Expiry Date
                </Button>
              </Box>
            )}
          </Box>
        </Box>
        </LocalizationProvider>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={handleShare}
          variant="contained"
          disabled={isLoading || !email.trim()}
          startIcon={
            isLoading ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <PersonAdd />
            )
          }
        >
          {isLoading ? 'Sharing...' : 'Share'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

