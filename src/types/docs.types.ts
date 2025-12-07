export interface Document {
  id: string;
  title: string;
  updatedAt: string;
  author: string;
  category?: string;
}

export type ViewMode = 'grid' | 'list';


