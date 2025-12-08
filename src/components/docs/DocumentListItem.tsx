import Link from 'next/link';
import { useState } from 'react';
import { Box, Card, CardContent, Typography, Chip, IconButton, Menu, MenuItem, useTheme, alpha } from '@mui/material';
import { Description, AccessTime, Person, MoreVert, Visibility, Edit, Delete } from '@mui/icons-material';
import { Document } from '@/types/docs.types';
import DeleteDocumentDialog from './DeleteDocumentDialog';

interface DocumentListItemProps {
  document: Document;
  onMoreClick?: (document: Document) => void;
  onDelete?: (documentId: string) => void;
  isOwner?: boolean;
}

export default function DocumentListItem({ document, onMoreClick, onDelete, isOwner = false }: DocumentListItemProps) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const menuOpen = Boolean(anchorEl);

  const handleMoreClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    onMoreClick?.(document);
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
        <CardContent sx={{ p: 1.5, py: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                p: 1,
                borderRadius: 1,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                flexShrink: 0,
              }}
            >
              <Description sx={{ fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {document.title}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', alignItems: 'center' }}>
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
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Person sx={{ fontSize: 12, color: theme.palette.text.secondary }} />
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.6875rem' }}>
                    {document.author}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AccessTime sx={{ fontSize: 12, color: theme.palette.text.secondary }} />
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.6875rem' }}>
                    {document.updatedAt}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <IconButton
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                padding: 0.5,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.action.hover, 0.1),
                },
              }}
              onClick={handleMoreClick}
            >
              <MoreVert sx={{ fontSize: 18 }} />
            </IconButton>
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
        {isOwner && (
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
        )}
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


