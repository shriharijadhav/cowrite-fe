import { Box, Paper, Typography, useTheme, alpha } from '@mui/material';
import { ReactNode } from 'react';

interface StatsCardProps {
  icon: ReactNode;
  value: number | string;
  label: string;
  iconColor?: string;
}

export default function StatsCard({ icon, value, label, iconColor }: StatsCardProps) {
  const theme = useTheme();
  const color = iconColor || theme.palette.primary.main;

  return (
    <Paper
      sx={{
        p: 2.5,
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        borderRadius: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            backgroundColor: alpha(color, 0.1),
            color: color,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1 }}>
            {value}
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: '0.75rem' }}>
            {label}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}


