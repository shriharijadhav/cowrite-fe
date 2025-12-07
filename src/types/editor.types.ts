/**
 * Editor Types
 * Type definitions for TipTap editor content and operations
 */

import { JSONContent } from '@tiptap/core';

/**
 * Document content stored as TipTap JSON
 */
export interface DocumentContent {
  type: 'doc';
  content?: JSONContent[];
}

/**
 * Editor state for managing document content
 */
export interface EditorState {
  content: DocumentContent | null;
  title: string;
  isSaving: boolean;
  lastSaved: Date | null;
  wordCount: number;
  characterCount: number;
}

/**
 * Auto-save configuration
 */
export interface AutoSaveConfig {
  enabled: boolean;
  debounceMs: number;
  onSave: (content: DocumentContent, title: string) => Promise<void>;
}

