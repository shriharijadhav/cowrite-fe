'use client';

import { EditorContent } from '@tiptap/react';
import { useTheme } from '@mui/material';
import type { Editor } from '@tiptap/react';
import { useEffect } from 'react';
import './TipTapEditor.css';

interface TipTapEditorProps {
  editor: Editor | null;
  editable?: boolean; // Control if editor is editable (default: true)
}

/**
 * TipTap Editor Content Component
 * Renders the TipTap editor content
 * 
 * Note: Editor instance should be created in parent component using useEditor hook
 */
export default function TipTapEditor({ editor, editable = true }: TipTapEditorProps) {
  const theme = useTheme();

  // Update theme attribute when theme changes
  // Must be called before any conditional returns to follow Rules of Hooks
  useEffect(() => {
    if (editor) {
      const editorElement = editor.view.dom;
      if (editorElement) {
        editorElement.setAttribute('data-theme', theme.palette.mode);
      }
    }
  }, [editor, theme.palette.mode]);

  // Update editor editable state
  useEffect(() => {
    if (editor) {
      editor.setEditable(editable);
    }
  }, [editor, editable]);

  if (!editor) {
    return (
      <div className="tiptap-wrapper">
        <div className="tiptap-editor" data-theme={theme.palette.mode}>
          <p>Loading editor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tiptap-wrapper">
      <EditorContent editor={editor} />
    </div>
  );
}

