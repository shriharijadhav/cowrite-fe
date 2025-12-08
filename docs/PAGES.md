# Pages Documentation

This document describes all pages and routes in the CoWrite-FE application.

## Route Overview

| Route | Path | Protected | Description |
|-------|------|-----------|-------------|
| Landing | `/` | No | Home/landing page with hero section |
| Login | `/login` | No | User login page |
| Register | `/register` | No | User registration page (firstName/lastName) |
| Docs Dashboard | `/docs` | Yes | Documents list and management |
| Document Editor | `/[id]` | Yes | Collaborative document editor with sharing |
| Trash | `/trash` | Yes | Deleted documents management |
| Profile | `/profile` | Yes | User profile and settings |
| 404 | `/404` | No | Page not found |
| Loading | Global | No | Loading state UI |
| Error | Global | No | Error boundary UI |

## Page Details

### 1. Landing Page (`/`)

**File**: `src/app/page.tsx` (90 lines - orchestrator component)

**Purpose**: 
- Marketing/landing page for unauthenticated users
- Redirects to `/docs` if user is already authenticated
- Showcases product features and value proposition
- Public route (redirects authenticated users)

**Component Structure**:
The landing page follows a modular architecture with separate components for each section:

- **`AnimatedBackground`** - Parallax background effect
- **`HeroSection`** - Main headline, CTA buttons, social proof
- **`FeaturesSection`** - 6 feature cards with icons
- **`StatsSection`** - Key metrics (10K+ teams, 1M+ documents, etc.)
- **`TestimonialsSection`** - Customer testimonials with ratings
- **`CTASection`** - Final call-to-action with trust indicators

**Data Source**:
- `landing.data.ts` - Centralized data for features and testimonials

**Layout Components Used**:
- `Header` - Navigation with auth buttons
- `Footer` - Site footer with links

**Features**:
- Hero section with gradient headline and CTAs
- 6 feature cards in responsive grid (1/2/3 columns)
- Statistics section with color-coded metrics
- Customer testimonials with star ratings
- Final CTA section with trust badges
- Parallax scrolling background effect
- Responsive design (mobile-first)
- Theme-aware styling (light/dark mode)

**Code Organization**:
- Main page acts as orchestrator (49 lines)
- Each section is a separate component (30-143 lines each)
- Data separated into constants file
- Follows Single Responsibility Principle

**Example**:
```tsx
// Main page orchestrator
export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  
  return (
    <Box>
      <AnimatedBackground scrollY={scrollY} />
      <Header showAuth={true} />
      <Box component="main">
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </Box>
      <Footer />
    </Box>
  );
}
```

---

### 2. Login Page (`/login`)

**File**: `src/app/(auth)/login/page.tsx` (153 lines)

**Purpose**: 
- User authentication
- Email/password login form
- Redirects to `/docs` on successful login
- Public route (redirects authenticated users to `/docs`)

**Components Used**:
- `Header` - Navigation
- `Input` - Email and password fields
- `Button` - Submit button
- MUI `Paper`, `Alert`, `Typography`

**Form Fields**:
- Email (required, type: email)
- Password (required, type: password)
- Remember me checkbox
- Forgot password link

**State Management**:
- Uses Redux `loginUser` action
- Displays loading state during authentication
- Shows error messages on failure
- Automatically redirects on success

**Validation**:
- Client-side: Required fields
- Server-side: Credentials validation (via service)

**Example**:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  dispatch(clearError());
  dispatch(loginUser({ email, password }));
};
```

---

### 3. Register Page (`/register`)

**File**: `src/app/(auth)/register/page.tsx` (174 lines)

**Purpose**: 
- New user registration
- Sign-up form with validation
- Redirects to `/docs` on successful registration
- Public route (redirects authenticated users to `/docs`)

**Components Used**:
- `Header` - Navigation
- `Input` - Form fields (name, email, password, confirm password)
- `Button` - Submit button
- MUI `Paper`, `Alert`, `Typography`

**Form Fields**:
- First Name (required, 1-50 characters)
- Last Name (optional, max 50 characters)
- Email (required, type: email)
- Password (required, type: password, min 6 characters)
- Confirm Password (required, must match password)

**State Management**:
- Uses Redux `registerUser` action
- Client-side validation (password match, length)
- Displays loading state
- Shows error messages
- Automatically redirects on success

**Validation**:
- Client-side: Password match, minimum length
- Server-side: Email uniqueness, validation (via service)

**Example**:
```tsx
if (password !== confirmPassword) {
  setLocalError('Passwords do not match');
  return;
}
dispatch(registerUser({ 
  firstName, 
  lastName: lastName.trim() || undefined,
  email, 
  password, 
  confirmPassword 
}));
```

---

### 4. Docs Dashboard (`/docs`)

**File**: `src/app/docs/page.tsx` (99 lines - orchestrator component)

**Purpose**: 
- Main dashboard for authenticated users
- Lists all user documents
- Search and filter functionality
- Create new documents
- View toggle (grid/list)

**Components Used**:
- `Header` - Navigation with user menu
- `Sidebar` - Responsive collapsible sidebar
- `DocumentHeader` - Page header with title and new document button
- `StatsSection` - Statistics cards (total docs, recent)
- `SearchBar` - Search input with icon
- `ViewToggle` - Grid/list view switcher
- `DocumentsGrid` - Grid layout for documents
- `DocumentsList` - List layout for documents
- `EmptyState` - Empty state display

**Features**:
- **Responsive Design**:
  - Mobile: Single column grid, stacked search/view toggle
  - Tablet: 2 columns, side-by-side controls
  - Desktop: 3-4 columns, full layout
- **View Modes**: Toggle between grid and list views
- **Search**: Real-time document filtering
- **Stats Cards**: Total documents and recent count
- **Document Cards**: Title, category, author, updated time
- **Empty State**: Contextual messaging and CTA
- **Full Height Layout**: No gaps, seamless design

**Protected Route**: 
- Yes - Wrapped in `ProtectedRoute` component
- Redirects to `/login` if not authenticated

**State Management**:
- Uses RTK Query `useGetDocumentsQuery` for document list
- Real-time data fetching with automatic cache updates
- Optimistic updates for mutations

**Responsive Breakpoints**:
- Mobile (< 600px): 1 column grid, stacked layout
- Tablet (600-960px): 2 columns
- Desktop (960-1280px): 3 columns
- Large Desktop (1280px+): 4 columns

**Example**:
```tsx
export default function DocsDashboardPage() {
  return (
    <ProtectedRoute>
      <DocsDashboardPageContent />
    </ProtectedRoute>
  );
}
```

---

### 5. Document Editor (`/[id]`)

**File**: `src/app/(docs)/[id]/page.tsx` (996 lines)

**Purpose**: 
- Collaborative document editing
- Rich text editor with formatting toolbar
- Document sharing with role-based permissions
- Document deletion (soft delete)
- Save status with Snackbar notifications
- Active users display

**Components Used**:
- `Header` - Navigation
- `Sidebar` - Responsive collapsible sidebar
- `TipTapEditor` - Main TipTap editor component
- `EditorToolbar` - Formatting toolbar
- `ShareDocumentModal` - Share document with users
- `DeleteDocumentDialog` - Delete confirmation
- `SnackbarComponent` - Save status notifications
- `useAutoSave` - Auto-save hook
- MUI `TextField`, `Paper`, `Container`, `Typography`, `Avatar`, `AvatarGroup`

**Features**:
- **Responsive Design**:
  - Mobile: Compact toolbar with horizontal scroll
  - Desktop: Full toolbar with all options
- **Document title input**: Fluid font size (clamp) with auto-save
- **TipTap Rich Text Editor**: 
  - Notion-like block-based editing
  - Rich text formatting (Bold, Italic, Headings, Lists, etc.)
  - Code blocks and blockquotes
  - Placeholder text
  - Theme-aware styling
- **Formatting Toolbar**: 
  - Sticky positioning
  - Heading selector with dropdown menu (visual preview)
  - Text formatting (Bold, Italic)
  - Lists (Bullet, Numbered)
  - Block elements (Quote, Code Block)
  - Undo/Redo with keyboard shortcuts
  - Active state indicators
  - Responsive icon sizes
- **Auto-save**: 
  - Debounced auto-save (2s delay)
  - Save status via Snackbar (bottom-right)
  - "Saving..." shown during save (info, blue)
  - "Saved" shown for 2 seconds after save (success, green)
  - Saves both content and title
- **Document Sharing**:
  - Share button (owner only)
  - Email input with role selection (viewer/editor)
  - Optional expiry date and time
  - Date/time pickers (24-hour format)
  - Shared users displayed with avatars
- **Document Deletion**:
  - Delete button (owner only)
  - Soft delete (moves to trash)
  - 7-day retention period
- **Permission System**:
  - Role-based access (owner/editor/viewer)
  - Permission checks for actions
  - Expiry date warnings
- **Active Users Display**:
  - Shows shared users with avatars
  - AvatarGroup with tooltips
  - Owner displayed first
- **Full height layout**: No gaps, seamless design

**Editor Features**:
- Keyboard shortcuts (Ctrl+B, Ctrl+I, Ctrl+Z, etc.)
- Visual heading preview in dropdown
- Smooth transitions and animations
- Error handling and recovery

**Protected Route**: 
- Yes - Wrapped in `ProtectedRoute` component
- Redirects to `/login` if not authenticated

**Dynamic Route**: 
- `[id]` parameter represents document ID
- Extracted from URL params

**Example**:
```tsx
export default function DocumentEditorPage() {
  return (
    <ProtectedRoute>
      <DocumentEditorPageContent />
    </ProtectedRoute>
  );
}
```

---

### 6. Trash Page (`/trash`)

**File**: `src/app/trash/page.tsx`

**Purpose**: 
- Manage deleted documents
- Restore documents from trash
- Permanently delete documents
- View days remaining until permanent deletion

**Components Used**:
- `Header` - Navigation
- `Sidebar` - Responsive collapsible sidebar
- `RestoreDocumentDialog` - Restore confirmation
- `DeleteDocumentDialog` - Permanent delete confirmation
- MUI `Box`, `Container`, `Typography`, `Button`, `Chip`, `Menu`

**Features**:
- **Document List**: Shows all deleted documents
- **Days Remaining**: Displays days until permanent deletion (7-day retention)
- **Restore**: Restore documents back to main list
- **Permanent Delete**: Immediately delete documents (cannot be restored)
- **Empty State**: Message when trash is empty
- **Menu Actions**: Context menu for each document

**State Management**:
- Uses RTK Query `useGetTrashDocumentsQuery`
- Uses `useRestoreDocumentMutation` for restoration
- Uses `usePermanentlyDeleteDocumentMutation` for permanent deletion

**Protected Route**: 
- Yes - Wrapped in `ProtectedRoute` component
- Redirects to `/login` if not authenticated

**Example**:
```tsx
const { data: documents } = useGetTrashDocumentsQuery();
const [restoreDocument] = useRestoreDocumentMutation();
const [permanentlyDeleteDocument] = usePermanentlyDeleteDocumentMutation();
```

---

### 7. Profile Page (`/profile`)

**File**: `src/app/profile/page.tsx` (194 lines)

**Purpose**: 
- User profile management
- Edit user information
- Account settings
- Change password, delete account

**Components Used**:
- `Header` - Navigation
- `ProtectedRoute` - Route protection
- `Button` - Action buttons
- MUI `TextField`, `Avatar`, `Paper`, `Container`

**Features**:
- **Responsive Design**:
  - Mobile: Stacked layout, full-width buttons
  - Desktop: Side-by-side layout, auto-width buttons
- **Profile picture**: Responsive avatar size (64px mobile, 80px desktop)
- **Editable fields**: Name, email, bio
- **Edit/Save/Cancel**: Toggle editing mode
- **Account settings**: Change password, delete account
- **Responsive spacing**: Adaptive padding and margins

**Protected Route**: 
- Yes - Wrapped in `ProtectedRoute` component
- Redirects to `/login` if not authenticated

**State Management**:
- Local state for form fields
- Future: Will sync with Redux user state

**Example**:
```tsx
export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfilePageContent />
    </ProtectedRoute>
  );
}
```

---

### 8. 404 Page (`/not-found`)

**File**: `src/app/not-found.tsx`

**Purpose**: 
- Handle unknown routes
- User-friendly error message
- Navigation back to main pages

**Components Used**:
- `Button` - Navigation buttons
- MUI `Box`, `Container`, `Typography`

**Features**:
- Large 404 display
- Helpful message
- Links to home and dashboard

**Example**:
```tsx
<Link href="/">
  <Button variant="primary">Go to Home</Button>
</Link>
```

---

### 9. Loading State (`/loading`)

**File**: `src/app/loading.tsx`

**Purpose**: 
- Global loading UI
- Shown during page transitions
- Provides visual feedback

**Components Used**:
- MUI `CircularProgress`, `Box`, `Typography`

**Features**:
- Centered spinner
- Loading text
- Theme-aware styling

---

### 10. Error Boundary (`/error`)

**File**: `src/app/error.tsx`

**Purpose**: 
- Global error handling
- Catches unhandled errors
- Provides recovery options

**Components Used**:
- `Button` - Retry and navigation buttons
- MUI `ErrorOutlineIcon`, `Box`, `Container`

**Features**:
- Error icon
- Error message
- Error ID (digest) for debugging
- Retry button
- Navigate home button

**Props**:
- `error`: Error object with optional `digest`
- `reset`: Function to reset error boundary

**Example**:
```tsx
export default function Error({ error, reset }: ErrorProps) {
  return (
    <Box>
      <ErrorOutlineIcon />
      <Typography>Something went wrong!</Typography>
      <Button onClick={reset}>Try Again</Button>
    </Box>
  );
}
```

## Route Protection

### Protected Routes

Routes that require authentication:
- `/docs` - Documents dashboard
- `/[id]` - Document editor
- `/trash` - Trash management
- `/profile` - User profile

**Implementation**: All protected routes are wrapped with `ProtectedRoute` component.

### Public Routes

Routes that redirect authenticated users:
- `/` - Landing page (redirects to `/docs` if authenticated)
- `/login` - Login page (redirects to `/docs` if authenticated)
- `/register` - Register page (redirects to `/docs` if authenticated)

**Implementation**: Public routes are wrapped with `PublicRoute` component.

### Protection Implementation

**ProtectedRoute Component**:
```tsx
export default function DocsPage() {
  return (
    <ProtectedRoute>
      <DocsDashboardPageContent />
    </ProtectedRoute>
  );
}
```

**PublicRoute Component**:
```tsx
export default function LoginPage() {
  return (
    <PublicRoute redirectTo="/docs">
      <LoginPageContent />
    </PublicRoute>
  );
}
```

**Features**:
- Automatic auth state checking on mount
- Loading states during auth verification
- Smooth redirects (no flash of content)
- Prevents authenticated users from accessing auth pages
- Prevents unauthenticated users from accessing protected pages

### Auth Initialization

**AuthInitializer**: 
- Added to root layout
- Checks localStorage on app load
- Syncs Redux state with stored tokens
- Ensures auth state is ready before pages render

## Navigation Flow

```mermaid
graph TD
    Start[User Visits App] --> CheckAuth{Authenticated?}
    CheckAuth -->|No| Landing[Landing Page]
    CheckAuth -->|Yes| Docs[Docs Dashboard]
    
    Landing --> Login[Login Page]
    Landing --> Register[Register Page]
    
    Login -->|Success| Docs
    Register -->|Success| Docs
    
    Docs --> Editor[Document Editor]
    Docs --> Profile[Profile Page]
    
    Editor --> Docs
    Profile --> Docs
```

## Page State Management

### Authentication State
- Managed by Redux `authSlice`
- Accessed via `useAppSelector(selectIsAuthenticated)`
- Updated by `loginUser`, `registerUser`, `logoutUser` actions

### Loading States
- Component-level loading (form submissions)
- Page-level loading (data fetching)
- Global loading (route transitions)

### Error States
- Form validation errors
- API errors
- Global error boundary

