import { Box, useTheme } from '@mui/material';
import { Search } from '@mui/icons-material';
import Input from '@/components/ui/Input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'Search documents...' }: SearchBarProps) {
  const theme = useTheme();

  return (
    <Box sx={{ flex: 1, maxWidth: { xs: '100%', sm: '500px' }, position: 'relative' }}>
      <Search
        sx={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          color: theme.palette.text.secondary,
          fontSize: 20,
          pointerEvents: 'none',
        }}
      />
      <Input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{
          '& .MuiOutlinedInput-root': {
            pl: 5,
          },
        }}
      />
    </Box>
  );
}


