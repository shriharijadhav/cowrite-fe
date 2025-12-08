import Link from 'next/link';
import { useState } from 'react';
import { Box, Card, CardContent, Typography, Chip, Divider, IconButton, Menu, MenuItem, useTheme, alpha } from '@mui/material';
import { Description, AccessTime, Person, Visibility, Edit, MoreVert, Delete } from '@mui/icons-material';
import { Document } from '@/types/docs.types';
import DeleteDocumentDialog from './DeleteDocumentDialog';

interface DocumentCardProps {
  document: Document;
  onDelete?: (documentId: string) => void;
  isOwner?: boolean;
}

export default function DocumentCard({ document, onDelete, isOwner = false }: DocumentCardProps) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const menuOpen = Boolean(anchorEl);

  const handleMoreClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    onDelete?.(document.id);
    setDeleteDialogOpen(false);
  };

  return (
    <Link href={`/${document.id}`} style={{ textDecoration: 'none' }}>
      <Card
        sx={{
          height: '100%',
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          borderRadius: 1.5,
          display: 'flex',
          flexDirection: 'column',
          '&:hover': {
            boxShadow: theme.shadows[4],
            transform: 'translateY(-2px)',
            borderColor: alpha(theme.palette.primary.main, 0.3),
          },
        }}
      >
        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
            <Box
              sx={{
                p: 1,
                borderRadius: 1,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                mr: 1.5,
                flexShrink: 0,
              }}
            >
              <Description sx={{ fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 0.5 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    mb: 0.5,
                    fontSize: '0.875rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    lineHeight: 1.3,
                    flex: 1,
                  }}
                >
                  {document.title}
                </Typography>
                {isOwner && (
                  <IconButton
                    size="small"
                    sx={{
                      color: theme.palette.text.secondary,
                      flexShrink: 0,
                      padding: 0.5,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.action.hover, 0.1),
                      },
                    }}
                    onClick={handleMoreClick}
                  >
                    <MoreVert sx={{ fontSize: 16 }} />
                  </IconButton>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', alignItems: 'center', mt: 0.5 }}>
                {document.category && (
                  <Chip
                    label={document.category}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: '0.625rem',
                      backgroundColor: alpha(theme.palette.secondary.main, 0.2),
                      color: theme.palette.text.secondary,
                      '& .MuiChip-label': {
                        px: 0.75,
                      },
                    }}
                  />
                )}
                {document.permissions && (
                  <>
                    {document.permissions.role === 'viewer' && (
                      <Chip
                        icon={<Visibility sx={{ fontSize: 11 }} />}
                        label="View Only"
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.625rem',
                          backgroundColor: alpha(theme.palette.info.main, 0.2),
                          color: theme.palette.info.main,
                          '& .MuiChip-label': {
                            px: 0.75,
                          },
                        }}
                      />
                    )}
                    {document.permissions.role === 'editor' && (
                      <Chip
                        icon={<Edit sx={{ fontSize: 11 }} />}
                        label="Editor"
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.625rem',
                          backgroundColor: alpha(theme.palette.primary.main, 0.2),
                          color: theme.palette.primary.main,
                          '& .MuiChip-label': {
                            px: 0.75,
                          },
                        }}
                      />
                    )}
                  </>
                )}
              </Box>
            </Box>
          </Box>
          <Box sx={{ mt: 'auto', pt: 1.5 }}>
            <Divider sx={{ mb: 1.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTime sx={{ fontSize: 12, color: theme.palette.text.secondary }} />
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.6875rem' }}>
                  {document.updatedAt}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Person sx={{ fontSize: 12, color: theme.palette.text.secondary }} />
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.6875rem' }}>
                  {document.author}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleMenuClose}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem
          onClick={handleDeleteClick}
          sx={{
            color: theme.palette.error.main,
            '&:hover': {
              backgroundColor: alpha(theme.palette.error.main, 0.1),
            },
          }}
        >
            <Delete sx={{ mr: 1.5, fontSize: 16 }} />
          Delete
        </MenuItem>
      </Menu>

      <DeleteDocumentDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        documentTitle={document.title}
      />
    </Link>
  );
}


