# Features Documentation

This document describes the feature modules in CoWrite-FE and their implementation.

## Feature Architecture

Features are organized as self-contained modules following the feature-based architecture pattern. Each feature contains its own components, hooks, utilities, and Redux slices.

```mermaid
graph TB
    subgraph Features["Feature Modules"]
        Auth["Auth Feature"]
        Documents["Documents Feature"]
        Collaboration["Collaboration Feature"]
    end
    
    subgraph Auth["Auth Feature"]
        Auth --> AuthComponents["Components"]
        Auth --> AuthHooks["Hooks"]
        Auth --> AuthUtils["Utils"]
        Auth --> AuthSlice["Redux Slice"]
        Auth --> AuthService["Service"]
    end
    
    subgraph Documents["Documents Feature"]
        Documents --> DocComponents["Components"]
        Documents --> DocHooks["Hooks"]
        Documents --> DocUtils["Utils"]
        Documents --> DocSlice["Redux Slice"]
        Documents --> DocService["Service"]
    end
    
    subgraph Collaboration["Collaboration Feature"]
        Collaboration --> CollabComponents["Components"]
        Collaboration --> CollabHooks["Hooks"]
        Collaboration --> CollabUtils["Utils"]
        Collaboration --> CollabSlice["Redux Slice"]
        Collaboration --> CollabService["Service"]
    end
```

## Current Implementation Status

### ✅ Implemented Features

1. **Authentication Feature** - Fully implemented
2. **Theme System** - Fully implemented

### 🚧 Planned Features

1. **Documents Feature** - Partially implemented (UI only)
2. **Collaboration Feature** - Planned

---

## Authentication Feature

### Overview

The authentication feature handles user login, registration, logout, and session management.

### Structure

```
src/
├── store/slices/authSlice.ts      # Redux slice
├── store/selectors/authSelectors.ts  # Selectors
├── lib/services/auth-service.ts   # Service layer
├── types/auth.types.ts           # Type definitions
└── components/auth/
    ├── ProtectedRoute.tsx         # Route protection
    ├── PublicRoute.tsx            # Public route protection
    └── AuthInitializer.tsx        # Auth initialization
```

### Redux Slice

**File**: `src/store/slices/authSlice.ts`

**State**:
```typescript
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

**Actions**:
- `loginUser` - Async thunk for login
- `registerUser` - Async thunk for registration
- `logoutUser` - Async thunk for logout
- `checkAuthStatus` - Async thunk to check auth status
- `clearError` - Clear error message
- `setUser` - Set user directly

**Usage**:
```typescript
// Dispatch login
dispatch(loginUser({ email, password }));

// Select auth state
const isAuthenticated = useAppSelector(selectIsAuthenticated);
const user = useAppSelector(selectCurrentUser);
```

### Service Layer

**File**: `src/lib/services/auth-service.ts`

**Methods**:
- `login(credentials)` - Authenticate user
- `register(credentials)` - Register new user
- `logout()` - Clear session
- `refreshToken()` - Refresh access token
- `checkAuthStatus()` - Verify authentication

**Features**:
- Token storage in localStorage
- Error handling
- Type-safe API calls
- Simulated API (ready for real API integration)

### Selectors

**File**: `src/store/selectors/authSelectors.ts`

**Selectors**:
- `selectIsAuthenticated` - Check if user is authenticated
- `selectCurrentUser` - Get current user
- `selectAuthLoading` - Get loading state
- `selectAuthError` - Get error message
- `selectAccessToken` - Get access token

**Usage**:
```typescript
const isAuthenticated = useAppSelector(selectIsAuthenticated);
const user = useAppSelector(selectCurrentUser);
```

### Components

**ProtectedRoute**:
- Wraps protected pages
- Checks authentication
- Redirects to login if not authenticated
- Shows loading state

**PublicRoute**:
- Wraps public pages (login, register, landing)
- Redirects authenticated users to protected pages
- Prevents authenticated users from accessing auth pages

**AuthInitializer**:
- Initializes auth state on app load
- Checks localStorage for tokens
- Syncs Redux state with stored tokens

### Type Definitions

**File**: `src/types/auth.types.ts`

**Types**:
- `User` - User object
- `AuthState` - Redux state shape
- `LoginCredentials` - Login form data
- `RegisterCredentials` - Registration form data
- `AuthResponse` - API response shape

---

## Documents Feature

**Status**: ✅ Partially Implemented (UI Complete)

### Overview

The documents feature handles document listing, search, and view management. Document editing is planned.

### Current Structure

```
src/
├── app/docs/page.tsx              # Docs dashboard page
├── app/(docs)/[id]/page.tsx       # Document editor page
├── components/docs/                # Document components
│   ├── DocumentCard.tsx           # Grid view card
│   ├── DocumentListItem.tsx       # List view item
│   ├── DocumentsGrid.tsx          # Grid layout
│   ├── DocumentsList.tsx          # List layout
│   ├── DocumentHeader.tsx         # Page header
│   ├── StatsCard.tsx              # Stat card
│   ├── StatsSection.tsx           # Stats container
│   ├── SearchBar.tsx              # Search input
│   ├── ViewToggle.tsx             # Grid/list toggle
│   ├── EmptyState.tsx             # Empty state
│   └── SidebarDocumentItem.tsx    # Sidebar item
└── types/docs.types.ts            # Document types
```

### Current Implementation

**Components**:
- ✅ Document grid/list views with responsive layouts
- ✅ Search functionality (client-side filtering)
- ✅ View toggle (grid/list modes)
- ✅ Statistics display (total docs, recent)
- ✅ Empty state handling
- ✅ Responsive design (mobile-first)
- ✅ Document cards with metadata
- ✅ Category chips
- ✅ Recent documents in sidebar

**Features**:
- ✅ Responsive grid (1/2/3/4 columns based on screen size)
- ✅ Real-time search filtering
- ✅ Grid and list view modes
- ✅ Statistics cards
- ✅ Empty state with contextual messaging
- ✅ Mobile drawer sidebar
- ✅ Collapsible desktop sidebar

### Editor Feature

**Status**: ✅ Implemented

**Location**: `src/components/editor/`, `src/app/(docs)/[id]/page.tsx`, `src/hooks/useAutoSave.ts`

**Components**:
- `TipTapEditor.tsx` - Main TipTap editor component
- `EditorToolbar.tsx` - Formatting toolbar with heading selector
- `TipTapEditor.css` - Notion-like styling

**Features**:
- ✅ **Rich Text Editing**: TipTap-based editor with Notion-like experience
- ✅ **Formatting Options**:
  - Bold, Italic
  - Headings (H1, H2, H3) with dropdown selector
  - Bullet and numbered lists
  - Blockquotes
  - Code blocks
- ✅ **Auto-save**: Debounced auto-save (2s delay) with status indicator
- ✅ **Keyboard Shortcuts**: Ctrl+B (Bold), Ctrl+I (Italic), Ctrl+Z (Undo), etc.
- ✅ **Theme Support**: Light/dark mode styling
- ✅ **SSR-safe**: Prevents hydration issues
- ✅ **World-class UX**: 
  - Visual heading preview in dropdown
  - Active state indicators
  - Smooth transitions
  - Tooltips with keyboard shortcuts
- ✅ **Data Storage**: JSON format (TipTap's native format)

**Data Format**:
Documents are stored as TipTap JSON:
```typescript
{
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text: 'Hello World' }]
    }
  ]
}
```

**Auto-save Implementation**:
- Uses `useAutoSave` hook with 2s debounce
- Saves both content and title
- Shows save status in toolbar
- Prevents excessive API calls

**Editor Extensions**:
- StarterKit (headings, lists, bold, italic, etc.)
- Placeholder extension
- Typography extension

**Future Enhancements**:
- 🚧 Image support
- 🚧 Table support
- 🚧 Link support
- 🚧 Real-time collaboration
- 🚧 AI-powered features

### Redux Slice (Planned)

**Planned State**:
```typescript
interface DocumentsState {
  items: Document[];
  currentDocument: Document | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filters: DocumentFilters;
}
```

**Planned Actions**:
- 🚧 `fetchDocuments` - Load all documents
- 🚧 `fetchDocument` - Load single document
- 🚧 `createDocument` - Create new document
- 🚧 `updateDocument` - Update document
- 🚧 `deleteDocument` - Delete document
- 🚧 `searchDocuments` - Search documents

### Service Layer (Planned)

**Planned Methods**:
- 🚧 `getDocuments()` - Fetch all documents
- 🚧 `getDocument(id)` - Fetch single document
- 🚧 `createDocument(data)` - Create document
- 🚧 `updateDocument(id, data)` - Update document
- 🚧 `deleteDocument(id)` - Delete document

---

## Collaboration Feature (Planned)

### Overview

The collaboration feature will handle real-time collaboration, presence indicators, and cursor tracking.

### Planned Structure

```
src/features/collaboration/
├── components/
│   ├── PresenceIndicator.tsx
│   ├── CursorIndicator.tsx
│   └── CollaborationPanel.tsx
├── hooks/
│   ├── usePresence.ts
│   └── useCollaboration.ts
├── utils/
│   └── collaboration-helpers.ts
└── types.ts
```

### Redux Slice (Planned)

**Planned State**:
```typescript
interface CollaborationState {
  activeUsers: User[];
  cursors: CursorPosition[];
  isConnected: boolean;
  connectionStatus: 'connected' | 'disconnected' | 'connecting';
}
```

**Planned Actions**:
- `setActiveUsers` - Update active users
- `updateCursor` - Update user cursor position
- `setConnectionStatus` - Update connection status

---

## Feature Interaction

### Authentication → Documents

```mermaid
sequenceDiagram
    participant Auth
    participant Docs
    participant Redux
    
    Auth->>Redux: loginUser()
    Redux->>Redux: Update auth state
    Docs->>Redux: Check isAuthenticated
    Redux-->>Docs: Allow access
    Docs->>Redux: fetchDocuments()
```

### Documents → Collaboration

```mermaid
sequenceDiagram
    participant Docs
    participant Collab
    participant Redux
    
    Docs->>Redux: fetchDocument(id)
    Redux-->>Docs: Document data
    Docs->>Collab: Initialize collaboration
    Collab->>Redux: setActiveUsers()
    Collab->>Redux: updateCursor()
```

---

## Feature Best Practices

1. **Separation of Concerns**: Each feature is self-contained
2. **Reusability**: Features can be used independently
3. **Type Safety**: All features use TypeScript
4. **State Management**: Features use Redux slices
5. **Service Layer**: API calls abstracted in services
6. **Testing**: Features can be tested in isolation

---

## Future Enhancements

1. **Feature Modules Directory**: Move to `src/features/` structure
2. **Document Management**: Full CRUD operations
3. **Real-time Collaboration**: WebSocket integration
4. **File Upload**: Document attachments
5. **Version History**: Document versioning
6. **Sharing**: Document sharing and permissions

