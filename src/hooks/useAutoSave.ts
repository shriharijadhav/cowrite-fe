import { useEffect, useRef, useCallback } from 'react';
import { DocumentContent } from '@/types/editor.types';

interface UseAutoSaveOptions {
  onSave: (content: DocumentContent, title: string) => Promise<void>;
  debounceMs?: number;
  enabled?: boolean;
}

/**
 * Custom hook for auto-saving document content
 * Debounces save operations to avoid excessive API calls
 * 
 * @param onSave - Function to call when saving
 * @param debounceMs - Debounce delay in milliseconds (default: 2000)
 * @param enabled - Whether auto-save is enabled (default: true)
 */
export function useAutoSave({
  onSave,
  debounceMs = 2000,
  enabled = true,
}: UseAutoSaveOptions) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSavingRef = useRef(false);

  const save = useCallback(
    async (content: DocumentContent, title: string) => {
      if (!enabled || isSavingRef.current) {
        return;
      }

      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set new timeout
      timeoutRef.current = setTimeout(async () => {
        isSavingRef.current = true;
        try {
          await onSave(content, title);
        } catch (error) {
          console.error('Auto-save failed:', error);
        } finally {
          isSavingRef.current = false;
        }
      }, debounceMs);
    },
    [onSave, debounceMs, enabled]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { save };
}

