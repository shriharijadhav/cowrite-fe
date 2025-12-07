import { Box } from '@mui/material';
import { Document } from '@/types/docs.types';
import DocumentListItem from './DocumentListItem';

interface DocumentsListProps {
  documents: Document[];
  onMoreClick?: (document: Document) => void;
}

export default function DocumentsList({ documents, onMoreClick }: DocumentsListProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {documents.map((doc) => (
        <DocumentListItem key={doc.id} document={doc} onMoreClick={onMoreClick} />
      ))}
    </Box>
  );
}


