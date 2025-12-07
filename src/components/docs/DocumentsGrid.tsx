import { Box } from '@mui/material';
import { Document } from '@/types/docs.types';
import DocumentCard from './DocumentCard';

interface DocumentsGridProps {
  documents: Document[];
}

export default function DocumentsGrid({ documents }: DocumentsGridProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(2, 1fr)',
          lg: 'repeat(3, 1fr)',
          xl: 'repeat(4, 1fr)',
        },
        gap: { xs: 2, sm: 2.5, md: 3 },
      }}
    >
      {documents.map((doc) => (
        <DocumentCard key={doc.id} document={doc} />
      ))}
    </Box>
  );
}


