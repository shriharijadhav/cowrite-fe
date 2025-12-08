import Link from 'next/link';
import { Box, Typography, useTheme } from '@mui/material';
import { Add } from '@mui/icons-material';
import Button from '@/components/ui/Button';

export default function DocumentHeader() {
  const theme = useTheme();

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'flex-start', sm: 'flex-start' }, 
        mb: { xs: 2, sm: 3 },
        gap: { xs: 2, sm: 0 },
      }}
    >
      <Box>
        <Typography 
          variant="h2" 
          sx={{ 
            mb: { xs: 0.5, sm: 1 }, 
            fontWeight: 700,
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem', lg: '2.25rem' },
          }}
        >
          Documents
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: theme.palette.text.secondary,
            fontSize: { xs: '0.875rem', sm: '1rem' },
            display: { xs: 'none', sm: 'block' },
          }}
        >
          Manage and organize your documents
        </Typography>
      </Box>
      <Box
        component={Link}
        href="/docs/new"
        sx={{
          textDecoration: 'none',
          width: { xs: '100%', sm: 'auto' },
        }}
      >
        <Button 
          variant="primary" 
          size="md"
          fullWidth={false}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          <Add sx={{ fontSize: { xs: 18, sm: 20 } }} />
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            New Document
          </Box>
          <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
            New
          </Box>
        </Button>
      </Box>
    </Box>
  );
}


