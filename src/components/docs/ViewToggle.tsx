import { Box, IconButton, useTheme, alpha } from '@mui/material';
import { ViewModule, ViewList } from '@mui/icons-material';
import { ViewMode } from '@/types/docs.types';

interface ViewToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export default function ViewToggle({ viewMode, onViewModeChange }: ViewToggleProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 0.5,
        p: 0.5,
        backgroundColor: theme.palette.background.paper,
        borderRadius: 2,
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
      }}
    >
      <IconButton
        size="small"
        onClick={() => onViewModeChange('grid')}
        sx={{
          color: viewMode === 'grid' ? theme.palette.primary.main : theme.palette.text.secondary,
          backgroundColor: viewMode === 'grid' ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
          '&:hover': {
            backgroundColor: viewMode === 'grid' 
              ? alpha(theme.palette.primary.main, 0.15) 
              : alpha(theme.palette.action.hover, 0.05),
          },
        }}
      >
        <ViewModule />
      </IconButton>
      <IconButton
        size="small"
        onClick={() => onViewModeChange('list')}
        sx={{
          color: viewMode === 'list' ? theme.palette.primary.main : theme.palette.text.secondary,
          backgroundColor: viewMode === 'list' ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
          '&:hover': {
            backgroundColor: viewMode === 'list' 
              ? alpha(theme.palette.primary.main, 0.15) 
              : alpha(theme.palette.action.hover, 0.05),
          },
        }}
      >
        <ViewList />
      </IconButton>
    </Box>
  );
}


