import { Button as MUIButton, ButtonProps as MUIButtonProps } from '@mui/material';

interface ButtonProps extends Omit<MUIButtonProps, 'variant' | 'size'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  ...props
}: ButtonProps) {
  const muiVariant = variant === 'primary' ? 'contained' : variant === 'secondary' ? 'contained' : 'outlined';
  const muiSize = size === 'sm' ? 'small' : size === 'lg' ? 'large' : 'medium';
  
  const sx = {
    ...(variant === 'secondary' && {
      backgroundColor: 'secondary.main',
      color: 'text.primary',
      '&:hover': {
        backgroundColor: 'secondary.dark',
      },
    }),
    ...(variant === 'ghost' && {
      border: 'none',
      backgroundColor: 'transparent',
      '&:hover': {
        backgroundColor: 'action.hover',
      },
    }),
  };

  return (
    <MUIButton variant={muiVariant} size={muiSize} sx={sx} {...props}>
      {children}
    </MUIButton>
  );
}
