import { Box } from '@mui/material';
import { Description, AccessTime } from '@mui/icons-material';
import StatsCard from './StatsCard';

interface StatsSectionProps {
  totalDocuments: number;
  recentDocuments: number;
}

export default function StatsSection({ totalDocuments, recentDocuments }: StatsSectionProps) {
  return (
    <Box 
      sx={{ 
        display: 'grid', 
        gridTemplateColumns: { 
          xs: 'repeat(2, 1fr)', 
          sm: 'repeat(2, 1fr)', 
          md: 'repeat(4, 1fr)' 
        },
        gap: { xs: 1.5, sm: 2 },
        mb: { xs: 2, sm: 3 },
      }}
    >
      <StatsCard
        icon={<Description sx={{ fontSize: 24 }} />}
        value={totalDocuments}
        label="Total Docs"
      />
      <StatsCard
        icon={<AccessTime sx={{ fontSize: 24 }} />}
        value={recentDocuments}
        label="Recent"
        iconColor="#10B981"
      />
    </Box>
  );
}


