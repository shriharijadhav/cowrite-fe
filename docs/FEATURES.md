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

### Implemented Features

1. **Authentication Feature** - Fully implemented
2. **Theme System** - Fully implemented

### Planned Features

1. **Documents Feature** - Partially implemented (UI only)
2. **Collaboration Feature** - Planned

---

## Authentication Feature

### Overview

The authentication feature handles user login, registration, logout, and session management. User registration now uses firstName and lastName (with lastName optional) instead of a single name field.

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
- `User` - User object with firstName, lastName, fullName
- `AuthState` - Redux state shape
- `LoginCredentials` - Login form data
- `RegisterCredentials` - Registration form data (firstName, lastName, email, password, confirmPassword)
- `AuthResponse` - API response shape

**User Model**:
```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName?: string | null;
  fullName: string; // Computed: firstName + lastName or just firstName
  avatar?: string;
}
```

---

## Documents Feature

**Status**: Fully Implemented

### Overview

The documents feature handles complete document management including creation, editing, sharing, deletion, and trash management. All CRUD operations are implemented with full API integration.

### Current Structure

```
src/
├── app/docs/page.tsx              # Docs dashboard page
├── app/(docs)/[id]/page.tsx       # Document editor page
├── app/trash/page.tsx             # Trash page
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
│   ├── SidebarDocumentItem.tsx    # Sidebar item
│   ├── ShareDocumentModal.tsx     # Share document modal
│   ├── DeleteDocumentDialog.tsx   # Delete confirmation dialog
│   └── RestoreDocumentDialog.tsx  # Restore confirmation dialog
├── store/api/documentsApi.ts       # RTK Query document endpoints
└── types/docs.types.ts            # Document types
```

### Current Implementation

**Components**:
- Document grid/list views with responsive layouts
- Search functionality (client-side filtering)
- View toggle (grid/list modes)
- Statistics display (total docs, recent)
- Empty state handling
- Responsive design (mobile-first)
- Document cards with metadata
- Category chips
- Recent documents in sidebar

**Features**:
- Responsive grid (1/2/3/4/5 columns based on screen size)
- Real-time search filtering
- Grid and list view modes
- Statistics cards
- Empty state with contextual messaging
- Mobile drawer sidebar
- Collapsible desktop sidebar
- Document sharing with role-based permissions
- Document deletion (soft delete with trash)
- Trash management (restore or permanent delete)
- Permission-based access control (owner/editor/viewer)
- Shared document expiry dates
- Compact card/list item design

### Editor Feature

**Status**: Implemented

**Location**: `src/components/editor/`, `src/app/(docs)/[id]/page.tsx`, `src/hooks/useAutoSave.ts`

**Components**:
- `TipTapEditor.tsx` - Main TipTap editor component
- `EditorToolbar.tsx` - Formatting toolbar with heading selector
- `TipTapEditor.css` - Notion-like styling

**Features**:
- **Rich Text Editing**: TipTap-based editor with Notion-like experience
- **Formatting Options**:
  - Bold, Italic
  - Headings (H1, H2, H3) with dropdown selector
  - Bullet and numbered lists
  - Blockquotes
  - Code blocks
- **Auto-save**: Debounced auto-save (2s delay) with status indicator
- **Keyboard Shortcuts**: Ctrl+B (Bold), Ctrl+I (Italic), Ctrl+Z (Undo), etc.
- **Theme Support**: Light/dark mode styling
- **SSR-safe**: Prevents hydration issues
- **World-class UX**: 
  - Visual heading preview in dropdown
  - Active state indicators
  - Smooth transitions
  - Tooltips with keyboard shortcuts
- **Data Storage**: JSON format (TipTap's native format)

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
- Shows save status using Snackbar (bottom-right)
- "Saving..." shown during save (info, blue)
- "Saved" shown for 2 seconds after save (success, green)
- Prevents excessive API calls
- No UI shifts (Snackbar overlay)

**Editor Extensions**:
- StarterKit (headings, lists, bold, italic, etc.)
- Placeholder extension
- Typography extension

**Future Enhancements**:
- Image support
- Table support
- Link support
- Real-time collaboration
- AI-powered features

### RTK Query API

**File**: `src/store/api/documentsApi.ts`

**Implemented Endpoints**:
- `useGetDocumentsQuery` - Fetch all documents
- `useGetDocumentQuery` - Fetch single document
- `useCreateDocumentMutation` - Create new document
- `useUpdateDocumentMutation` - Update document
- `useDeleteDocumentMutation` - Soft delete document (move to trash)
- `useGetTrashDocumentsQuery` - Fetch documents in trash
- `useRestoreDocumentMutation` - Restore document from trash
- `usePermanentlyDeleteDocumentMutation` - Permanently delete document
- `useShareDocumentMutation` - Share document with user

**Features**:
- Automatic cache invalidation
- Optimistic updates
- Error handling
- Loading states
- Tag-based cache management

---

## Access Control Feature

**Status**: Fully Implemented

### Overview

Comprehensive document access control system with role-based permissions, following industry best practices with excellent UX.

### Permission Roles

1. **Owner** (`owner`)
   - Full control: view, edit, delete, share
   - Document author is always owner
   - Can grant/revoke permissions
   - Shows "Owner" badge (green)

2. **Editor** (`editor`)
   - Can view and edit
   - Cannot delete or change sharing
   - Cannot grant permissions
   - Shows "Editor" badge (primary)

3. **Viewer** (`viewer`)
   - Read-only access
   - Cannot edit, delete, or share
   - Can view document content
   - Shows "View Only" badge (blue)

### Frontend Implementation

#### Error Handling (`src/app/(docs)/[id]/page.tsx`)

**403 Access Denied UI**:
- Large warning icon
- Clear message: "Access Denied"
- Helpful description explaining the restriction
- Info alert with guidance
- Navigation buttons: "Go to Documents" and "Go Home"

**404 Not Found UI**:
- Large error icon
- Clear message: "Document Not Found"
- Helpful description
- Navigation options

#### Permission Indicators

**Document Editor**:
- Permission badge bar above toolbar showing:
  - "View Only" (blue) for viewers
  - "Editor" (primary) for editors
  - "Owner" (green) for owners
- Shows "Owned by {author}" for non-owners
- View-only banner alert for viewers

**Document List/Dashboard**:
- Permission chips on document cards:
  - "View Only" badge for viewer role
  - "Editor" badge for editor role
- Only shown for shared documents (not owners)

#### Read-Only Mode

**For Viewers**:
- Editor toolbar disabled (`disabled={!canEdit || isViewer}`)
- Editor set to read-only (`editable: canEdit && !isViewer`)
- Title field disabled
- View-only banner alert
- No auto-save (content updates disabled)

**Visual Feedback**:
- Disabled toolbar buttons
- Disabled title field (but still readable)
- Clear "View Only" indicators
- Helpful message explaining restrictions

### UX Best Practices Applied

1. **Clear Communication**:
   - Permission badges show role at a glance
   - Error messages explain what happened and why
   - View-only banner explains restrictions

2. **Visual Indicators**:
   - Color-coded permission badges:
     - Blue (info) for View Only
     - Primary for Editor
     - Green (success) for Owner
   - Icons for quick recognition
   - Consistent design language

3. **Graceful Degradation**:
   - Viewers can still see content
   - Disabled controls are clearly marked
   - Helpful guidance on how to get access

4. **Security**:
   - Backend enforces all permissions
   - Frontend reflects backend permissions
   - No sensitive data exposed in errors

5. **User Guidance**:
   - Clear error messages
   - Actionable next steps
   - Contact information hints (request access)

### Testing Scenarios

1. **Owner Access**:
   - Can view, edit, delete
   - Shows "Owner" badge
   - All controls enabled

2. **Editor Access**:
   - Can view and edit
   - Cannot delete
   - Shows "Editor" badge
   - Edit controls enabled

3. **Viewer Access**:
   - Can view only
   - Cannot edit or delete
   - Shows "View Only" badge
   - All edit controls disabled
   - View-only banner displayed

4. **No Access (403)**:
   - Shows "Access Denied" page
   - Clear error message
   - Navigation options provided

5. **Document Not Found (404)**:
   - Shows "Document Not Found" page
   - Helpful message
   - Navigation options

### API Integration

**Document Response with Permissions**:
```typescript
{
  id: string;
  title: string;
  content: any;
  author: string;
  permissions: {
    role: 'viewer' | 'editor' | 'owner';
    canView: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canShare: boolean;
    isOwner: boolean;
  }
}
```

**Permission Checks**:
- Frontend checks `permissions.canEdit` before enabling editor
- Frontend checks `permissions.canDelete` before showing delete button
- Frontend checks `permissions.isOwner` before showing share button
- Backend validates all operations server-side

### Future Enhancements

1. **Sharing UI**: Enhanced share button for owners
2. **Permission Management**: UI to grant/revoke permissions
3. **Request Access**: Button to request permission from owner
4. **Activity Log**: Track who accessed/edited documents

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

