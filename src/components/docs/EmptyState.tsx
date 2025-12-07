import Link from 'next/link';
import { Box, Paper, Typography, useTheme, alpha } from '@mui/material';
import { Folder, Add } from '@mui/icons-material';
import Button from '@/components/ui/Button';

interface EmptyStateProps {
  searchQuery?: string;
}

export default function EmptyState({ searchQuery }: EmptyStateProps) {
  const theme = useTheme();

  return (
    <Paper
      sx={{
        p: { xs: 4, sm: 6, md: 8 },
        textAlign: 'center',
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 3,
        }}
      >
        <Folder sx={{ fontSize: 40 }} />
      </Box>
      <Typography 
        variant="h5" 
        sx={{ 
          mb: 1.5, 
          fontWeight: 600,
          color: theme.palette.text.primary,
        }}
      >
        {searchQuery ? 'No documents found' : 'No documents yet'}
      </Typography>
      <Typography 
        variant="body1" 
        sx={{ 
          mb: 4, 
          color: theme.palette.text.secondary,
          maxWidth: 400,
          mx: 'auto',
        }}
      >
        {searchQuery
          ? `No documents match "${searchQuery}". Try a different search term.`
          : 'Get started by creating your first document. Organize your thoughts, collaborate with your team, and keep everything in one place.'}
      </Typography>
      {!searchQuery && (
        <Link href="/docs/new" style={{ textDecoration: 'none' }}>
          <Button 
            variant="primary" 
            size="md"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Add sx={{ fontSize: 20 }} />
            Create Your First Document
          </Button>
        </Link>
      )}
    </Paper>
  );
}


