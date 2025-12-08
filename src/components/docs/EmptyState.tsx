import Link from 'next/link';
import { Box, Paper, Typography, useTheme, alpha, Fade } from '@mui/material';
import { Folder, Add, SearchOff, Description } from '@mui/icons-material';
import Button from '@/components/ui/Button';

interface EmptyStateProps {
  searchQuery?: string;
}

export default function EmptyState({ searchQuery }: EmptyStateProps) {
  const theme = useTheme();
  const isSearch = !!searchQuery?.trim();

  return (
    <Fade in timeout={500}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 6, md: 8 },
          textAlign: 'center',
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          borderRadius: 3,
          maxWidth: 600,
          mx: 'auto',
        }}
      >
        <Box
          sx={{
            width: { xs: 80, sm: 100 },
            height: { xs: 80, sm: 100 },
            borderRadius: '50%',
            backgroundColor: isSearch 
              ? alpha(theme.palette.warning.main, 0.1)
              : alpha(theme.palette.primary.main, 0.1),
            color: isSearch 
              ? theme.palette.warning.main
              : theme.palette.primary.main,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
            transition: 'all 0.3s ease',
          }}
        >
          {isSearch ? (
            <SearchOff sx={{ fontSize: { xs: 40, sm: 50 } }} />
          ) : (
            <Description sx={{ fontSize: { xs: 40, sm: 50 } }} />
          )}
        </Box>
        <Typography 
          variant="h4" 
          sx={{ 
            mb: 1.5, 
            fontWeight: 700,
            color: theme.palette.text.primary,
            fontSize: { xs: '1.5rem', sm: '2rem' },
          }}
        >
          {isSearch ? 'No documents found' : 'No documents yet'}
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            mb: 4, 
            color: theme.palette.text.secondary,
            maxWidth: 500,
            mx: 'auto',
            fontSize: { xs: '0.875rem', sm: '1rem' },
            lineHeight: 1.6,
          }}
        >
          {isSearch
            ? `We couldn't find any documents matching "${searchQuery}". Try adjusting your search terms or create a new document.`
            : 'Get started by creating your first document. Organize your thoughts, collaborate with your team, and keep everything in one place.'}
        </Typography>
        {!isSearch && (
          <Link href="/docs/new" style={{ textDecoration: 'none' }}>
            <Button 
              variant="primary" 
              size="md"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 3,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              <Add sx={{ fontSize: 22 }} />
              Create Your First Document
            </Button>
          </Link>
        )}
        {isSearch && (
          <Box sx={{ mt: 3 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                color: theme.palette.text.secondary,
                mb: 2,
              }}
            >
              Search tips:
            </Typography>
            <Box 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: 1,
                alignItems: 'flex-start',
                maxWidth: 300,
                mx: 'auto',
                textAlign: 'left',
              }}
            >
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                • Try different keywords
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                • Check your spelling
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                • Search by title, category, or author
              </Typography>
            </Box>
          </Box>
        )}
      </Paper>
    </Fade>
  );
}


