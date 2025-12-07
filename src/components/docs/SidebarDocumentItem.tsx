import Link from 'next/link';
import { Box, Typography, Tooltip, useTheme, alpha } from '@mui/material';
import { Description } from '@mui/icons-material';
import { Document } from '@/types/docs.types';

interface SidebarDocumentItemProps {
  document: Document;
  isActive: boolean;
  isCollapsed?: boolean;
}

export default function SidebarDocumentItem({ 
  document, 
  isActive, 
  isCollapsed = false 
}: SidebarDocumentItemProps) {
  const theme = useTheme();

  if (isCollapsed) {
    return (
      <Tooltip title={document.title} placement="right">
        <Link
          href={`/${document.id}`}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 48,
              height: 48,
              borderRadius: 2,
              mb: 0.5,
              backgroundColor: isActive 
                ? alpha(theme.palette.primary.main, 0.1) 
                : 'transparent',
              color: isActive 
                ? theme.palette.primary.main 
                : theme.palette.text.secondary,
              cursor: 'pointer',
              transition: 'all 0.2s',
              '&:hover': {
                backgroundColor: isActive 
                  ? alpha(theme.palette.primary.main, 0.15) 
                  : alpha(theme.palette.action.hover, 0.1),
              },
            }}
          >
            <Description />
          </Box>
        </Link>
      </Tooltip>
    );
  }

  return (
    <Link
      href={`/${document.id}`}
      style={{ textDecoration: 'none', width: '100%', color: 'inherit' }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: 2,
          py: 1,
          borderRadius: 2,
          mb: 0.5,
          backgroundColor: isActive 
            ? alpha(theme.palette.primary.main, 0.1) 
            : 'transparent',
          color: isActive 
            ? theme.palette.primary.main 
            : theme.palette.text.primary,
          cursor: 'pointer',
          transition: 'all 0.2s',
          '&:hover': {
            backgroundColor: isActive 
              ? alpha(theme.palette.primary.main, 0.15) 
              : alpha(theme.palette.action.hover, 0.1),
          },
        }}
      >
        <Description sx={{ mr: 2, fontSize: 18 }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: isActive ? 600 : 400,
              fontSize: '0.875rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {document.title}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontSize: '0.75rem',
              color: theme.palette.text.secondary,
              display: 'block',
            }}
          >
            {document.updatedAt}
          </Typography>
        </Box>
      </Box>
    </Link>
  );
}


