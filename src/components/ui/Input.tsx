import { TextField, TextFieldProps } from '@mui/material';

interface InputProps extends Omit<TextFieldProps, 'variant'> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  ...props
}: InputProps) {
  return (
    <TextField
      label={label}
      variant="outlined"
      fullWidth
      error={!!error}
      helperText={error}
      {...props}
    />
  );
}
