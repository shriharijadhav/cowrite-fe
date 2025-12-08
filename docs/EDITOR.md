# Editor Documentation

This document describes the TipTap rich text editor implementation in CoWrite-FE.

## Overview

CoWrite-FE uses **TipTap** as the foundation for its rich text editor, providing a Notion-like editing experience. The editor is fully integrated with the application's theme system, auto-save functionality, and follows best practices for Next.js App Router.

## Technology Stack

- **TipTap React** (`@tiptap/react`) - Core editor framework
- **TipTap StarterKit** (`@tiptap/starter-kit`) - Essential extensions
- **TipTap Placeholder** (`@tiptap/extension-placeholder`) - Placeholder text
- **TipTap Typography** (`@tiptap/extension-typography`) - Typography enhancements
- **Material UI** - Toolbar components and styling
- **Custom CSS** - Notion-like editor styling

## Architecture

### Component Structure

```
src/
├── components/editor/
│   ├── TipTapEditor.tsx       # Main editor component
│   ├── EditorToolbar.tsx      # Formatting toolbar
│   └── TipTapEditor.css       # Editor styling
├── hooks/
│   └── useAutoSave.ts         # Auto-save hook
└── types/
    └── editor.types.ts        # Editor type definitions
```

### Data Flow

```mermaid
graph TD
    User[User Types] --> Editor[TipTapEditor]
    Editor --> onUpdate[onUpdate Callback]
    onUpdate --> AutoSave[useAutoSave Hook]
    AutoSave --> Debounce[2s Debounce]
    Debounce --> Save[Save to API]
    Save --> Snackbar[Snackbar Notification]
    Snackbar --> Info["Saving..." (info, blue)]
    Snackbar --> Success["Saved" (success, green, 2s)]
```

## Components

### TipTapEditor

**Location**: `src/components/editor/TipTapEditor.tsx`

**Purpose**: Renders the TipTap editor content with theme support

**Props**:
```typescript
interface TipTapEditorProps {
  editor: Editor | null; // TipTap editor instance
}
```

**Features**:
- SSR-safe rendering (`immediatelyRender: false`)
- Theme-aware styling (light/dark mode)
- Automatic theme attribute updates
- Loading state handling

**Usage**:
```tsx
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TipTapEditor from '@/components/editor/TipTapEditor';

const editor = useEditor({
  extensions: [StarterKit],
  content: { type: 'doc', content: [] },
});

<TipTapEditor editor={editor} />
```

### EditorToolbar

**Location**: `src/components/editor/EditorToolbar.tsx`

**Purpose**: Provides formatting controls with world-class UX

**Features**:
- **Text Formatting**: Bold, Italic
- **Heading Selector**: Dropdown menu with visual preview
- **Lists**: Bullet and numbered lists
- **Block Elements**: Blockquotes, code blocks
- **History**: Undo/Redo
- **Active States**: Visual feedback for active formatting
- **Keyboard Shortcuts**: Tooltips show shortcuts

**Keyboard Shortcuts**:
- `Ctrl+B` / `Cmd+B` - Bold
- `Ctrl+I` / `Cmd+I` - Italic
- `Ctrl+Z` / `Cmd+Z` - Undo
- `Ctrl+Shift+Z` / `Cmd+Shift+Z` - Redo

**Heading Selector UX**:
- Dropdown menu with all heading options
- Visual preview of each heading style
- Clear labels and descriptions
- Active state highlighting
- Icon feedback (changes based on selection)

## Auto-Save

### useAutoSave Hook

**Location**: `src/hooks/useAutoSave.ts`

**Purpose**: Debounced auto-save functionality

**Features**:
- 2-second debounce delay (configurable)
- Prevents excessive API calls
- Automatic cleanup on unmount
- Error handling
- Save status shown via Snackbar (bottom-right)
- "Saving..." shown during save (info, blue)
- "Saved" shown for 2 seconds after save (success, green)
- No UI shifts (Snackbar is overlay)

**Usage**:
```tsx
import { useAutoSave } from '@/hooks/useAutoSave';

const { save } = useAutoSave({
  onSave: async (content, title) => {
    await saveDocument(documentId, { content, title });
  },
  debounceMs: 2000,
  enabled: true,
});

// Call when content changes
save(content, title);
```

**Best Practices**:
- Use 1-3 second debounce for optimal UX
- Handle errors in the `onSave` callback
- Disable auto-save for read-only documents

## Data Format

### Document Content Structure

Documents are stored as TipTap JSON:

```typescript
interface DocumentContent {
  type: 'doc';
  content?: JSONContent[];
}
```

**Example**:
```json
{
  "type": "doc",
  "content": [
    {
      "type": "heading",
      "attrs": { "level": 1 },
      "content": [
        { "type": "text", "text": "My Document" }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        { "type": "text", "text": "This is a paragraph with " },
        { "type": "text", "marks": [{ "type": "bold" }], "text": "bold text" }
      ]
    }
  ]
}
```

### Saving Content

```tsx
// Get content as JSON
const content = editor.getJSON() as DocumentContent;

// Save to API
await saveDocument(documentId, { content, title });
```

### Loading Content

```tsx
// Load from API
const document = await getDocument(documentId);

// Set editor content
editor.commands.setContent(document.content);
```

## Styling

### TipTapEditor.css

**Location**: `src/components/editor/TipTapEditor.css`

**Features**:
- Notion-like block-based styling
- Theme-aware (light/dark mode)
- Responsive typography
- Code block styling
- Blockquote styling
- List styling
- Placeholder styling

**Theme Support**:
The editor uses `data-theme` attribute to switch between light and dark modes:
- `data-theme="light"` - Light mode styling
- `data-theme="dark"` - Dark mode styling

## Editor Extensions

### StarterKit

Includes:
- **Headings** (H1, H2, H3)
- **Bold** and **Italic**
- **Lists** (Bullet, Ordered)
- **Blockquote**
- **Code Block**
- **Hard Break**
- **History** (Undo/Redo)

### Placeholder Extension

Shows placeholder text when editor is empty:
```tsx
Placeholder.configure({
  placeholder: 'Start writing...',
  emptyEditorClass: 'tiptap-is-empty',
})
```

### Typography Extension

Enhances typography with:
- Smart quotes
- Em dashes
- Ellipses
- Other typographic improvements

## Integration

### Document Editor Page

**Location**: `src/app/(docs)/[id]/page.tsx`

**Integration Steps**:
1. Initialize editor with extensions
2. Set up auto-save hook
3. Handle content updates
4. Load document on mount
5. Save on changes

**Example**:
```tsx
const editor = useEditor({
  extensions: [StarterKit, Placeholder, Typography],
  content: initialContent,
  onUpdate: ({ editor }) => {
    const content = editor.getJSON() as DocumentContent;
    save(content, title);
  },
});

<TipTapEditor editor={editor} />
<EditorToolbar editor={editor} />
```

## Best Practices

### 1. SSR Safety

Always use `immediatelyRender: false` to prevent hydration issues:
```tsx
const editor = useEditor({
  immediatelyRender: false,
  // ... other options
});
```

### 2. Editor Instance Management

- Create editor instance in parent component
- Pass editor instance to child components
- Clean up on unmount (handled automatically by TipTap)

### 3. Content Updates

- Use `editor.commands.setContent()` to update content
- Check if content changed before updating to avoid unnecessary re-renders
- Handle loading states when fetching content

### 4. Error Handling

- Wrap editor operations in try-catch blocks
- Provide fallback UI for errors
- Log errors for debugging

### 5. Performance

- Debounce auto-save operations
- Use `editor.getJSON()` instead of `editor.getHTML()` for storage
- Minimize re-renders by memoizing callbacks

## Future Enhancements

### Planned Features

- **Image Support**: Upload and embed images
- **Table Support**: Create and edit tables
- **Link Support**: Add and edit links
- **Real-time Collaboration**: Multi-user editing
- **AI Features**: AI-powered writing assistance
- **Export Options**: PDF, Markdown, HTML export
- **Version History**: Track document changes
- **Comments**: Add comments to documents

### Extension Ideas

- **Mention Extension**: @mentions for users
- **Task List Extension**: Checkbox lists
- **Math Extension**: Mathematical equations
- **Diagram Extension**: Flowcharts and diagrams
- **Slash Commands**: Quick actions (like Notion)

## Troubleshooting

### Common Issues

**1. Hydration Mismatch**
- Ensure `immediatelyRender: false` is set
- Don't access `localStorage` during SSR
- Use `useEffect` for client-only operations

**2. Editor Not Rendering**
- Check if editor instance is created
- Verify extensions are properly imported
- Check browser console for errors

**3. Auto-save Not Working**
- Verify `onSave` callback is provided
- Check debounce delay is appropriate
- Ensure `enabled` is set to `true`

**4. Styling Issues**
- Verify CSS file is imported
- Check `data-theme` attribute is set
- Ensure theme colors are accessible

## Resources

- [TipTap Documentation](https://tiptap.dev/)
- [TipTap React Guide](https://tiptap.dev/docs/editor/getting-started/install/react)
- [TipTap Extensions](https://tiptap.dev/docs/editor/extensions)
- [ProseMirror Guide](https://prosemirror.net/docs/guide/)

