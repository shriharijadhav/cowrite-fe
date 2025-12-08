'use client';

import { useState } from 'react';
import {
  Box,
  IconButton,
  Divider,
  Tooltip,
  useTheme,
  alpha,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  Title,
  FormatListBulleted,
  FormatListNumbered,
  FormatQuote,
  Code,
  Undo,
  Redo,
  Link,
  TextFields,
} from '@mui/icons-material';
import { useEditor } from '@tiptap/react';

interface EditorToolbarProps {
  editor: ReturnType<typeof useEditor> | null;
  disabled?: boolean; // Disable all toolbar buttons (for view-only mode)
}

/**
 * Editor Toolbar Component
 * Provides formatting controls for the TipTap editor with world-class UX
 */
export default function EditorToolbar({ editor, disabled = false }: EditorToolbarProps) {
  const theme = useTheme();
  const [headingMenuAnchor, setHeadingMenuAnchor] = useState<null | HTMLElement>(null);

  if (!editor) {
    return null;
  }

  const isActive = (name: string, options?: Record<string, any>) => {
    return editor.isActive(name, options);
  };

  const getCurrentHeading = () => {
    if (isActive('heading', { level: 1 })) return 1;
    if (isActive('heading', { level: 2 })) return 2;
    if (isActive('heading', { level: 3 })) return 3;
    return 0; // Paragraph
  };

  const handleHeadingClick = (event: React.MouseEvent<HTMLElement>) => {
    setHeadingMenuAnchor(event.currentTarget);
  };

  const handleHeadingClose = () => {
    setHeadingMenuAnchor(null);
  };

  const setHeading = (level: 1 | 2 | 3 | 0) => {
    // Use toggleHeading which automatically handles paragraph conversion
    // When toggling off a heading, it converts to paragraph
    if (level === 0) {
      // Convert to paragraph by toggling off any active heading
      const currentLevel = getCurrentHeading();
      if (currentLevel > 0) {
        // Toggle off the current heading to convert to paragraph
        editor.chain().focus().toggleHeading({ level: currentLevel as 1 | 2 | 3 }).run();
      }
      // If already paragraph, do nothing (or you could explicitly set it)
    } else {
      // Set heading level - toggleHeading will set it if not active, or toggle off if already active
      // We want to ensure it's set to the specified level, so:
      // 1. If already that level, toggle it off (convert to paragraph)
      // 2. If different level or paragraph, set to the specified level
      if (isActive('heading', { level })) {
        // Already this level - toggle off to paragraph
        editor.chain().focus().toggleHeading({ level }).run();
      } else {
        // Set to this heading level (clears other headings first)
        editor.chain().focus().toggleHeading({ level }).run();
      }
    }
    handleHeadingClose();
  };

  const currentHeading = getCurrentHeading();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 0.5, sm: 1 },
        flexWrap: 'wrap',
        overflowX: 'auto',
        p: { xs: 0.5, sm: 1 },
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        scrollbarWidth: 'none',
      }}
    >
      {/* Text Formatting */}
      <Tooltip title="Bold (Ctrl+B)" placement="bottom" arrow>
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('bold')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('bold')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: isActive('bold')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            <FormatBold fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Italic (Ctrl+I)" placement="bottom" arrow>
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('italic')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('italic')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: isActive('italic')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            <FormatItalic fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: { xs: 0.5, sm: 1 }, display: { xs: 'none', sm: 'block' } }}
      />

      {/* Heading Selector - Dropdown Menu with Visual Preview */}
      <Tooltip 
        title={`Text Style${currentHeading > 0 ? ` (H${currentHeading})` : ' (Paragraph)'}`} 
        placement="bottom" 
        arrow
      >
        <span>
          <IconButton
            size="small"
            onClick={handleHeadingClick}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor:
                currentHeading > 0
                  ? alpha(theme.palette.primary.main, 0.1)
                  : 'transparent',
              color:
                currentHeading > 0
                  ? theme.palette.primary.main
                  : theme.palette.text.secondary,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor:
                  currentHeading > 0
                    ? alpha(theme.palette.primary.main, 0.15)
                    : alpha(theme.palette.action.hover, 0.1),
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            {currentHeading > 0 ? (
              <Title fontSize="small" />
            ) : (
              <TextFields fontSize="small" />
            )}
          </IconButton>
        </span>
      </Tooltip>

      {/* Heading Menu - World-class UX with visual preview */}
      <Menu
        anchorEl={headingMenuAnchor}
        open={Boolean(headingMenuAnchor)}
        onClose={handleHeadingClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        PaperProps={{
          sx: {
            minWidth: 240,
            mt: 0.5,
            boxShadow: theme.palette.mode === 'dark' 
              ? '0 4px 20px rgba(0,0,0,0.5)' 
              : '0 4px 20px rgba(0,0,0,0.15)',
          },
        }}
        MenuListProps={{
          sx: { py: 0.5 },
        }}
      >
        <MenuItem
          onClick={() => setHeading(0)}
          selected={currentHeading === 0}
          sx={{
            backgroundColor:
              currentHeading === 0
                ? alpha(theme.palette.primary.main, 0.12)
                : 'transparent',
            '&:hover': {
              backgroundColor: alpha(theme.palette.action.hover, 0.08),
            },
            py: 1.5,
            px: 2,
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <TextFields fontSize="small" />
          </ListItemIcon>
          <ListItemText>
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: currentHeading === 0 ? 600 : 400,
                color: currentHeading === 0 
                  ? theme.palette.primary.main 
                  : theme.palette.text.primary,
              }}
            >
              Paragraph
            </Typography>
            <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.7rem' }}>
              Normal text
            </Typography>
          </ListItemText>
        </MenuItem>
        
        <MenuItem
          onClick={() => setHeading(1)}
          selected={currentHeading === 1}
          sx={{
            backgroundColor:
              currentHeading === 1
                ? alpha(theme.palette.primary.main, 0.12)
                : 'transparent',
            '&:hover': {
              backgroundColor: alpha(theme.palette.action.hover, 0.08),
            },
            py: 1.5,
            px: 2,
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <Title fontSize="small" />
          </ListItemIcon>
          <ListItemText>
            <Typography 
              variant="h6" 
              sx={{ 
                fontSize: '1.5rem', 
                fontWeight: 700,
                color: currentHeading === 1 
                  ? theme.palette.primary.main 
                  : theme.palette.text.primary,
                mb: 0.25,
              }}
            >
              Heading 1
            </Typography>
            <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.7rem' }}>
              Largest heading
            </Typography>
          </ListItemText>
        </MenuItem>
        
        <MenuItem
          onClick={() => setHeading(2)}
          selected={currentHeading === 2}
          sx={{
            backgroundColor:
              currentHeading === 2
                ? alpha(theme.palette.primary.main, 0.12)
                : 'transparent',
            '&:hover': {
              backgroundColor: alpha(theme.palette.action.hover, 0.08),
            },
            py: 1.5,
            px: 2,
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <Title fontSize="small" />
          </ListItemIcon>
          <ListItemText>
            <Typography 
              variant="h6" 
              sx={{ 
                fontSize: '1.25rem', 
                fontWeight: 600,
                color: currentHeading === 2 
                  ? theme.palette.primary.main 
                  : theme.palette.text.primary,
                mb: 0.25,
              }}
            >
              Heading 2
            </Typography>
            <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.7rem' }}>
              Medium heading
            </Typography>
          </ListItemText>
        </MenuItem>
        
        <MenuItem
          onClick={() => setHeading(3)}
          selected={currentHeading === 3}
          sx={{
            backgroundColor:
              currentHeading === 3
                ? alpha(theme.palette.primary.main, 0.12)
                : 'transparent',
            '&:hover': {
              backgroundColor: alpha(theme.palette.action.hover, 0.08),
            },
            py: 1.5,
            px: 2,
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <Title fontSize="small" />
          </ListItemIcon>
          <ListItemText>
            <Typography 
              variant="h6" 
              sx={{ 
                fontSize: '1.125rem', 
                fontWeight: 600,
                color: currentHeading === 3 
                  ? theme.palette.primary.main 
                  : theme.palette.text.primary,
                mb: 0.25,
              }}
            >
              Heading 3
            </Typography>
            <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontSize: '0.7rem' }}>
              Small heading
            </Typography>
          </ListItemText>
        </MenuItem>
      </Menu>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: { xs: 0.5, sm: 1 }, display: { xs: 'none', sm: 'block' } }}
      />

      {/* Lists */}
      <Tooltip title="Bullet List" placement="bottom" arrow>
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('bulletList')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('bulletList')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: isActive('bulletList')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            <FormatListBulleted fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Numbered List" placement="bottom" arrow>
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('orderedList')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('orderedList')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: isActive('orderedList')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            <FormatListNumbered fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: { xs: 0.5, sm: 1 }, display: { xs: 'none', sm: 'block' } }}
      />

      {/* Block Elements */}
      <Tooltip title="Quote" placement="bottom">
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('blockquote')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('blockquote')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              '&:hover': {
                backgroundColor: isActive('blockquote')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
              },
            }}
          >
            <FormatQuote fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Code Block" placement="bottom">
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            disabled={disabled}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              backgroundColor: isActive('codeBlock')
                ? alpha(theme.palette.primary.main, 0.1)
                : 'transparent',
              color: isActive('codeBlock')
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
              '&:hover': {
                backgroundColor: isActive('codeBlock')
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.action.hover, 0.1),
              },
            }}
          >
            <Code fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: { xs: 0.5, sm: 1 }, display: { xs: 'none', sm: 'block' } }}
      />

      {/* History */}
      <Tooltip title="Undo (Ctrl+Z)" placement="bottom">
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              color: theme.palette.text.secondary,
              '&:hover': {
                backgroundColor: alpha(theme.palette.action.hover, 0.1),
              },
              '&:disabled': {
                opacity: 0.3,
              },
            }}
          >
            <Undo fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Redo (Ctrl+Shift+Z)" placement="bottom">
        <span>
          <IconButton
            size="small"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            sx={{
              minWidth: { xs: 36, sm: 40 },
              color: theme.palette.text.secondary,
              '&:hover': {
                backgroundColor: alpha(theme.palette.action.hover, 0.1),
              },
              '&:disabled': {
                opacity: 0.3,
              },
            }}
          >
            <Redo fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </Box>
  );
}

