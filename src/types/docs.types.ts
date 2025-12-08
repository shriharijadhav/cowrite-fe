export interface DocumentPermissions {
  role: 'owner' | 'editor' | 'viewer' | null;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canShare: boolean;
  isOwner: boolean;
  expiresAt?: string | null; // ISO date string when access expires
}

export interface SharedUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
}

export interface Document {
  id: string;
  title: string;
  updatedAt: string;
  deletedAt?: string; // ISO date string when document was deleted
  author: string;
  category?: string;
  content?: any; // TipTap JSON content
  permissions?: DocumentPermissions;
  sharedUsers?: SharedUser[]; // Users who have access to this document (excluding owner)
}

export type ViewMode = 'grid' | 'list';


