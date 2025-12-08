import { Box } from '@mui/material';
import { Document } from '@/types/docs.types';
import DocumentCard from './DocumentCard';

interface DocumentsGridProps {
  documents: Document[];
  onDelete?: (documentId: string) => void;
}

export default function DocumentsGrid({ documents, onDelete }: DocumentsGridProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
          xl: 'repeat(5, 1fr)',
        },
        gap: { xs: 1.5, sm: 2, md: 2 },
      }}
    >
      {documents.map((doc) => (
        <DocumentCard
          key={doc.id}
          document={doc}
          onDelete={onDelete}
          isOwner={doc.permissions?.isOwner || false}
        />
      ))}
    </Box>
  );
}


