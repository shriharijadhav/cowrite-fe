import Link from 'next/link';
import { Box, Card, CardContent, Typography, Chip, IconButton, useTheme, alpha } from '@mui/material';
import { Description, AccessTime, Person, MoreVert } from '@mui/icons-material';
import { Document } from '@/types/docs.types';

interface DocumentListItemProps {
  document: Document;
  onMoreClick?: (document: Document) => void;
}

export default function DocumentListItem({ document, onMoreClick }: DocumentListItemProps) {
  const theme = useTheme();

  const handleMoreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onMoreClick?.(document);
  };

  return (
    <Link href={`/${document.id}`} style={{ textDecoration: 'none' }}>
      <Card
        sx={{
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          borderRadius: 2,
          '&:hover': {
            boxShadow: theme.shadows[4],
            borderColor: alpha(theme.palette.primary.main, 0.3),
            backgroundColor: alpha(theme.palette.primary.main, 0.02),
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1.5,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                flexShrink: 0,
              }}
            >
              <Description sx={{ fontSize: 32 }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {document.title}
                </Typography>
                {document.category && (
                  <Chip
                    label={document.category}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.7rem',
                      backgroundColor: alpha(theme.palette.secondary.main, 0.2),
                      color: theme.palette.text.secondary,
                    }}
                  />
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Person sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem' }}>
                    {document.author}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AccessTime sx={{ fontSize: 14, color: theme.palette.text.secondary }} />
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem' }}>
                    {document.updatedAt}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <IconButton
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.action.hover, 0.1),
                },
              }}
              onClick={handleMoreClick}
            >
              <MoreVert />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
}


