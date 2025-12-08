# Components Documentation

This document describes all reusable components in the CoWrite-FE application.

## Component Categories

1. **UI Components** (`src/components/ui/`) - Reusable UI primitives
2. **Layout Components** (`src/components/layout/`) - Page structure components
3. **Landing Components** (`src/components/landing/`) - Landing page section components
4. **Auth Components** (`src/components/auth/`) - Authentication-related components
5. **Docs Components** (`src/components/docs/`) - Document management components
6. **Editor Components** (`src/components/editor/`) - TipTap rich text editor components
7. **Provider Components** (`src/components/providers/`) - Context providers

## UI Components

### Button

**File**: `src/components/ui/Button.tsx`

**Library**: Material UI (wrapped)

**Purpose**: Reusable button component with multiple variants

**Props**:
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  // ... all standard button props (onClick, disabled, etc.)
}
```

**Variants**:
- `primary`: Primary action (contained, primary color)
- `secondary`: Secondary action (contained, secondary color)
- `outline`: Outlined button (outlined variant)
- `ghost`: Transparent button (no border, hover effect)

**Sizes**:
- `sm`: Small (MUI small)
- `md`: Medium (MUI medium) - default
- `lg`: Large (MUI large)

**Usage**:
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>

<Button variant="outline" size="sm">
  Cancel
</Button>
```

**Styling**: MUI with custom theme overrides

---

### Input

**File**: `src/components/ui/Input.tsx`

**Library**: Material UI (TextField)

**Purpose**: Form input field with label and error handling

**Props**:
```typescript
interface InputProps {
  label?: string;
  error?: string;
  // ... all standard TextField props (type, value, onChange, etc.)
}
```

**Features**:
- Optional label
- Error message display
- Full width by default
- Rounded corners (8px)
- Theme-aware styling

**Usage**:
```tsx
<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  placeholder="you@example.com"
/>

<Input
  label="Password"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  error={passwordError}
  required
/>
```

**Styling**: MUI TextField with custom theme overrides

---

### Modal

**File**: `src/components/ui/Modal.tsx`

**Library**: Material UI (Dialog)

**Purpose**: Modal dialog for confirmations, forms, and content display

**Props**:
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  // ... Dialog props (maxWidth, fullWidth, etc.)
}
```

**Features**:
- Backdrop overlay
- Close button in header
- Optional footer section
- Responsive sizing
- Theme-aware styling

**Usage**:
```tsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Confirm Action"
  footer={
    <>
      <Button variant="outline" onClick={handleClose}>Cancel</Button>
      <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
    </>
  }
>
  <Typography>Are you sure you want to proceed?</Typography>
</Modal>
```

**Styling**: MUI Dialog with custom styling

---

### SnackbarComponent

**File**: `src/components/ui/Toast.tsx`

**Library**: Material UI (Snackbar + Alert)

**Purpose**: Reusable Snackbar component with type-based styling for user feedback

**Props**:
```typescript
interface SnackbarComponentProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  open: boolean;
  onClose: () => void;
  autoHideDuration?: number | null;
  anchorOrigin?: SnackbarOrigin;
}
```

**Types**:
- `success`: Green alert (confirms actions)
- `error`: Red alert (critical issues)
- `info`: Blue alert (informational messages)
- `warning`: Orange/Yellow alert (warnings)

**Features**:
- Configurable auto-hide duration (default: 6000ms)
- Customizable positioning (default: bottom-center)
- Close button
- Color-coded by type
- Filled variant for better visibility

**Usage**:
```tsx
<SnackbarComponent
  message="Document saved successfully!"
  type="success"
  open={showSnackbar}
  onClose={() => setShowSnackbar(false)}
  autoHideDuration={2000}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
/>
```

**Best Practices**:
- Bottom-center for general notifications
- Bottom-right for non-critical updates
- Use success for confirmations
- Use error for critical issues
- Use info for informational messages

**Styling**: MUI Snackbar + Alert (filled variant)

---

## Layout Components

### Navbar

**File**: `src/components/layout/Navbar.tsx`

**Library**: Material UI (AppBar, Toolbar, Menu)

**Purpose**: Top navigation bar with logo, theme toggle, and auth buttons

**Props**:
```typescript
interface NavbarProps {
  showAuth?: boolean; // Show login/register buttons
}
```

**Features**:
- **Sticky positioning**: Always visible at top
- **Theme toggle**: Light/dark mode switcher
- **Responsive design**:
  - Mobile: Hamburger menu for sidebar, compact buttons
  - Desktop: Full navigation with all buttons
- **Conditional rendering**: Shows different content based on auth state
- **User menu**: Avatar dropdown with profile and logout options
- **Logo/brand link**: Navigates to home or docs based on auth state

**Mobile Features**:
- Hamburger menu icon (only on authenticated pages)
- Compact button sizes
- Hidden "Log in" button (only "Sign up" visible)
- Hidden "Documents" button

**Usage**:
```tsx
<Navbar showAuth={true} />
```

**Styling**: MUI AppBar with custom theme and responsive breakpoints

---

### Header

**File**: `src/components/layout/Header.tsx`

**Purpose**: Wrapper component for Navbar

**Props**:
```typescript
interface HeaderProps {
  showAuth?: boolean;
}
```

**Usage**:
```tsx
<Header showAuth={false} />
```

---

### Sidebar

**File**: `src/components/layout/Sidebar.tsx`

**Library**: Material UI (Paper, Drawer, List)

**Purpose**: Responsive side navigation with collapsible functionality

**Props**:
```typescript
interface SidebarProps {
  documents?: Document[];
}
```

**Features**:
- **Responsive Design**:
  - Mobile: Drawer overlay (slides in from left)
  - Tablet/Desktop: Permanent sidebar (collapsible)
- **Collapsible**: Toggle between expanded (280px) and collapsed (72px) states
- **Navigation Items**: All Documents, Starred, Archived
- **New Document Button**: Prominent CTA in header
- **Recent Documents**: List of recently accessed documents
- **Active State**: Highlights current page/document
- **State Persistence**: Sidebar state saved to localStorage
- **Smooth Transitions**: Animated width changes

**Context**: Uses `SidebarContext` for state management

**Usage**:
```tsx
<Sidebar documents={documents} />
```

**Mobile Behavior**:
- Hidden by default
- Opens as drawer overlay when hamburger menu is clicked
- Auto-closes when navigating to a document
- Full-width drawer (280px)

**Desktop Behavior**:
- Always visible
- Can be collapsed to icon-only view
- Smooth width transition
- State persists across sessions

**Styling**: MUI Paper + Drawer with responsive breakpoints

---

### Footer

**File**: `src/components/layout/Footer.tsx`

**Library**: Material UI (Box, Grid, Typography)

**Purpose**: Site footer with links and copyright

**Features**:
- Three-column layout
- Product links
- Legal links
- Copyright notice
- Theme-aware styling

**Usage**:
```tsx
<Footer />
```

**Styling**: MUI Grid + Tailwind

---

## Landing Components

### AnimatedBackground

**File**: `src/components/landing/AnimatedBackground.tsx` (30 lines)

**Purpose**: Parallax background effect for landing page

**Props**:
```typescript
interface AnimatedBackgroundProps {
  scrollY: number; // Scroll position for parallax effect
}
```

**Features**:
- Gradient background (theme-aware)
- Parallax scrolling effect
- Smooth transitions

**Usage**:
```tsx
<AnimatedBackground scrollY={scrollY} />
```

---

### HeroSection

**File**: `src/components/landing/HeroSection.tsx` (143 lines)

**Purpose**: Main hero section with headline, CTAs, and social proof

**Features**:
- Gradient headline text
- Trust badge with trending icon
- Primary and secondary CTA buttons
- Social proof (avatar groups, star rating)
- Responsive typography

**Usage**:
```tsx
<HeroSection />
```

---

### FeaturesSection

**File**: `src/components/landing/FeaturesSection.tsx` (123 lines)

**Purpose**: Displays 6 feature cards in a responsive grid

**Data Source**: `landing.data.ts` - `features` array

**Features**:
- Responsive grid (1/2/3 columns)
- Color-coded feature icons
- Hover animations (lift + shadow)
- Theme-aware colors

**Usage**:
```tsx
<FeaturesSection />
```

---

### StatsSection

**File**: `src/components/landing/StatsSection.tsx` (55 lines)

**Purpose**: Displays key metrics and statistics

**Data Source**: `landing.data.ts` - `stats` array

**Features**:
- 4 statistics in responsive grid
- Color-coded numbers
- Clean, minimal design

**Usage**:
```tsx
<StatsSection />
```

---

### TestimonialsSection

**File**: `src/components/landing/TestimonialsSection.tsx` (98 lines)

**Purpose**: Customer testimonials with ratings

**Data Source**: `landing.data.ts` - `testimonials` array

**Features**:
- 3 testimonial cards
- 5-star ratings
- Avatar and user info
- Responsive grid layout

**Usage**:
```tsx
<TestimonialsSection />
```

---

### CTASection

**File**: `src/components/landing/CTASection.tsx` (103 lines)

**Purpose**: Final call-to-action section

**Features**:
- Prominent CTA card
- Gradient background
- Primary and secondary buttons
- Trust indicators (no credit card, free plan)

**Usage**:
```tsx
<CTASection />
```

---

### Landing Data

**File**: `src/components/landing/landing.data.ts` (96 lines)

**Purpose**: Centralized data constants for landing page

**Exports**:
- `features`: Array of feature objects with icon components, titles, descriptions, and color getters
- `testimonials`: Array of testimonial objects with user info and content
- `stats`: Array of statistic objects with values, labels, and colors

**Type Definitions**:
```typescript
interface Feature {
  iconComponent: typeof People;
  title: string;
  description: string;
  getColor: (theme: Theme) => string;
}

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}
```

**Usage**:
```tsx
import { features, testimonials, stats } from '@/components/landing/landing.data';
```

**Benefits**:
- Separation of data from presentation
- Easy to update content
- Type-safe with TypeScript
- Reusable across components

---

## Auth Components

### ProtectedRoute

**File**: `src/components/auth/ProtectedRoute.tsx`

**Purpose**: HOC/component to protect routes requiring authentication

**Props**:
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
}
```

**Features**:
- Checks authentication status on mount
- Shows loading state while checking
- Redirects to `/login` if not authenticated
- Only renders children if authenticated
- Prevents flash of protected content

**Usage**:
```tsx
export default function DocsPage() {
  return (
    <ProtectedRoute>
      <DocsDashboardPageContent />
    </ProtectedRoute>
  );
}
```

**Implementation**:
- Uses Redux `checkAuthStatus` action
- Uses `useAppSelector` to check auth state
- Uses Next.js `useRouter` for navigation
- Displays loading spinner during auth check

---

### PublicRoute

**File**: `src/components/auth/PublicRoute.tsx`

**Purpose**: Redirects authenticated users away from public pages (login/register)

**Props**:
```typescript
interface PublicRouteProps {
  children: React.ReactNode;
  redirectTo?: string; // Default: '/docs'
}
```

**Features**:
- Checks authentication status on mount
- Shows loading state while checking
- Redirects authenticated users to protected pages
- Only renders children if not authenticated
- Prevents authenticated users from accessing auth pages

**Usage**:
```tsx
export default function LoginPage() {
  return (
    <PublicRoute redirectTo="/docs">
      <LoginPageContent />
    </PublicRoute>
  );
}
```

**Implementation**:
- Uses Redux `checkAuthStatus` action
- Uses `useAppSelector` to check auth state
- Uses Next.js `useRouter` for navigation
- Displays loading spinner during auth check

---

### AuthInitializer

**File**: `src/components/auth/AuthInitializer.tsx`

**Purpose**: Initializes authentication state on app load

**Features**:
- Checks localStorage for tokens on app mount
- Dispatches `checkAuthStatus` to sync Redux state
- Runs once when app loads
- No visual output (returns null)

**Usage**:
```tsx
// In root layout.tsx
<ReduxProvider>
  <AuthInitializer />
  {children}
</ReduxProvider>
```

**Implementation**:
- Uses `useAppDispatch` to dispatch auth check
- Runs in `useEffect` on mount
- Ensures auth state is synced before pages render

---

## Docs Components

### DocumentCard

**File**: `src/components/docs/DocumentCard.tsx`

**Purpose**: Card component for displaying documents in grid view

**Props**:
```typescript
interface DocumentCardProps {
  document: Document;
  onDelete?: (document: Document) => void;
  isOwner?: boolean;
}
```

**Features**:
- Compact design with reduced padding and font sizes
- Fixed height for consistent grid layout
- Document icon with category chip
- Title with ellipsis (2 lines max)
- Metadata (author, updated time) with icons
- Hover animations (lift + shadow)
- Clickable link to document
- Delete option (owner only) via context menu
- Permission chips (Owner/Editor/Viewer)

**Usage**:
```tsx
<DocumentCard 
  document={doc} 
  onDelete={handleDelete}
  isOwner={doc.permissions?.isOwner}
/>
```

---

### DocumentListItem

**File**: `src/components/docs/DocumentListItem.tsx`

**Purpose**: List item component for displaying documents in list view

**Props**:
```typescript
interface DocumentListItemProps {
  document: Document;
  isCollapsed?: boolean; // For sidebar use
  onMoreClick?: (document: Document) => void;
  onDelete?: (document: Document) => void;
  isOwner?: boolean;
}
```

**Features**:
- Compact design with reduced padding and font sizes
- Horizontal layout with icon, title, metadata
- More options button (three dots menu)
- Category chip
- Permission chips (Owner/Editor/Viewer)
- Responsive to collapsed state (sidebar)
- Hover effects
- Delete option (owner only) via context menu

**Usage**:
```tsx
<DocumentListItem 
  document={doc} 
  onMoreClick={handleMoreClick}
  onDelete={handleDelete}
  isOwner={doc.permissions?.isOwner}
/>
```

---

### DocumentsGrid

**File**: `src/components/docs/DocumentsGrid.tsx`

**Purpose**: Grid layout wrapper for document cards

**Props**:
```typescript
interface DocumentsGridProps {
  documents: Document[];
}
```

**Features**:
- Responsive grid (1/2/3/4 columns based on screen size)
- Consistent spacing
- Mobile-first design

**Usage**:
```tsx
<DocumentsGrid documents={filteredDocuments} />
```

---

### DocumentsList

**File**: `src/components/docs/DocumentsList.tsx`

**Purpose**: List layout wrapper for document list items

**Props**:
```typescript
interface DocumentsListProps {
  documents: Document[];
  onMoreClick?: (document: Document) => void;
}
```

**Features**:
- Vertical list layout
- Consistent spacing between items
- Full-width items

**Usage**:
```tsx
<DocumentsList documents={filteredDocuments} onMoreClick={handleMoreClick} />
```

---

### DocumentHeader

**File**: `src/components/docs/DocumentHeader.tsx`

**Purpose**: Page header for docs dashboard

**Features**:
- Title and subtitle
- "New Document" button
- Responsive layout (stacks on mobile)
- Button text adapts to screen size

**Usage**:
```tsx
<DocumentHeader />
```

---

### StatsCard

**File**: `src/components/docs/StatsCard.tsx`

**Purpose**: Reusable stat card component

**Props**:
```typescript
interface StatsCardProps {
  icon: ReactNode;
  value: number | string;
  label: string;
  iconColor?: string;
}
```

**Features**:
- Icon with colored background
- Large value display
- Label text
- Customizable icon color

**Usage**:
```tsx
<StatsCard
  icon={<Description />}
  value={totalDocuments}
  label="Total Docs"
/>
```

---

### StatsSection

**File**: `src/components/docs/StatsSection.tsx`

**Purpose**: Container for stats cards

**Props**:
```typescript
interface StatsSectionProps {
  totalDocuments: number;
  recentDocuments: number;
}
```

**Features**:
- Responsive grid (2 columns mobile, 4 desktop)
- Pre-configured stats cards

**Usage**:
```tsx
<StatsSection 
  totalDocuments={totalDocuments}
  recentDocuments={recentDocuments}
/>
```

---

### SearchBar

**File**: `src/components/docs/SearchBar.tsx`

**Purpose**: Search input with icon

**Props**:
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
```

**Features**:
- Search icon on the left
- Responsive max-width
- Full-width on mobile

**Usage**:
```tsx
<SearchBar 
  value={searchQuery}
  onChange={setSearchQuery}
/>
```

---

### ViewToggle

**File**: `src/components/docs/ViewToggle.tsx`

**Purpose**: Toggle between grid and list view

**Props**:
```typescript
interface ViewToggleProps {
  viewMode: ViewMode; // 'grid' | 'list'
  onViewModeChange: (mode: ViewMode) => void;
}
```

**Features**:
- Two icon buttons (grid/list)
- Active state highlighting
- Smooth transitions

**Usage**:
```tsx
<ViewToggle 
  viewMode={viewMode}
  onViewModeChange={setViewMode}
/>
```

---

### EmptyState

**File**: `src/components/docs/EmptyState.tsx`

**Purpose**: Empty state display when no documents found

**Props**:
```typescript
interface EmptyStateProps {
  searchQuery?: string;
}
```

**Features**:
- Large icon (Folder)
- Contextual messaging (search vs. empty)
- Call-to-action button (when no search)
- Responsive padding

**Usage**:
```tsx
<EmptyState searchQuery={searchQuery} />
```

---

### ShareDocumentModal

**File**: `src/components/docs/ShareDocumentModal.tsx`

**Purpose**: Modal for sharing documents with other users

**Props**:
```typescript
interface ShareDocumentModalProps {
  open: boolean;
  onClose: () => void;
  documentId: string;
  documentTitle: string;
}
```

**Features**:
- Email input for user to share with
- Role selection (viewer or editor)
- Optional expiry date and time picker
- Date picker opens on input click
- Time picker in 24-hour format
- Validation and error handling
- Success feedback via Snackbar

**Usage**:
```tsx
<ShareDocumentModal
  open={shareModalOpen}
  onClose={() => setShareModalOpen(false)}
  documentId={documentId}
  documentTitle={title}
/>
```

**Dependencies**:
- `@mui/x-date-pickers` for date/time selection
- `dayjs` for date handling

---

### DeleteDocumentDialog

**File**: `src/components/docs/DeleteDocumentDialog.tsx`

**Purpose**: Confirmation dialog for deleting documents

**Props**:
```typescript
interface DeleteDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  documentTitle: string;
  isLoading?: boolean;
}
```

**Features**:
- Confirmation message with document title
- Mentions 7-day retention in trash
- Loading state during deletion
- Cancel and confirm actions

**Usage**:
```tsx
<DeleteDocumentDialog
  open={deleteDialogOpen}
  onClose={() => setDeleteDialogOpen(false)}
  onConfirm={handleDelete}
  documentTitle={title}
  isLoading={isDeleting}
/>
```

---

### RestoreDocumentDialog

**File**: `src/components/docs/RestoreDocumentDialog.tsx`

**Purpose**: Confirmation dialog for restoring documents from trash

**Props**:
```typescript
interface RestoreDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  documentTitle: string;
  isLoading?: boolean;
}
```

**Features**:
- Confirmation message with document title
- Loading state during restoration
- Cancel and confirm actions

**Usage**:
```tsx
<RestoreDocumentDialog
  open={restoreDialogOpen}
  onClose={() => setRestoreDialogOpen(false)}
  onConfirm={handleRestore}
  documentTitle={document.title}
  isLoading={isRestoring}
/>
```

---

### SidebarDocumentItem

**File**: `src/components/docs/SidebarDocumentItem.tsx`

**Purpose**: Document item for sidebar list

**Props**:
```typescript
interface SidebarDocumentItemProps {
  document: Document;
  isActive: boolean;
  isCollapsed?: boolean;
}
```

**Features**:
- Adapts to collapsed state (icon-only vs. full)
- Active state highlighting
- Tooltip when collapsed
- Clickable link

**Usage**:
```tsx
<SidebarDocumentItem
  document={doc}
  isActive={isActive}
  isCollapsed={isCollapsed}
/>
```

---

## Editor Components

### TipTapEditor

**File**: `src/components/editor/TipTapEditor.tsx`

**Library**: TipTap React (`@tiptap/react`)

**Purpose**: Main TipTap editor component for rich text editing

**Props**:
```typescript
interface TipTapEditorProps {
  editor: Editor | null; // TipTap editor instance
}
```

**Features**:
- **Notion-like editing**: Block-based rich text editor
- **SSR-safe**: Uses `immediatelyRender: false` to prevent hydration issues
- **Theme-aware**: Automatically updates styling based on light/dark mode
- **Extensible**: Built on TipTap's extension system
- **Performance**: Optimized rendering and updates

**Dependencies**:
- `@tiptap/react` - Core TipTap React integration
- `@tiptap/starter-kit` - Essential extensions (headings, lists, bold, italic, etc.)
- `@tiptap/extension-placeholder` - Placeholder text support
- `@tiptap/extension-typography` - Typography enhancements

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

**Styling**: Custom CSS in `TipTapEditor.css` with Notion-like styling

---

### EditorToolbar

**File**: `src/components/editor/EditorToolbar.tsx`

**Library**: Material UI + TipTap

**Purpose**: Formatting toolbar for the TipTap editor with world-class UX

**Props**:
```typescript
interface EditorToolbarProps {
  editor: ReturnType<typeof useEditor> | null;
}
```

**Features**:
- **Text Formatting**: Bold, Italic with keyboard shortcuts
- **Heading Selector**: Dropdown menu with visual preview (Paragraph, H1, H2, H3)
- **Lists**: Bullet and numbered lists
- **Block Elements**: Blockquotes, code blocks
- **History**: Undo/Redo with keyboard shortcuts
- **Active States**: Visual feedback for active formatting
- **Responsive**: Mobile-friendly with horizontal scroll
- **Tooltips**: Helpful tooltips with keyboard shortcuts

**Keyboard Shortcuts**:
- `Ctrl+B` / `Cmd+B` - Bold
- `Ctrl+I` / `Cmd+I` - Italic
- `Ctrl+Z` / `Cmd+Z` - Undo
- `Ctrl+Shift+Z` / `Cmd+Shift+Z` - Redo

**Heading Menu Features**:
- Visual preview of each heading style
- Clear labels and descriptions
- Active state highlighting
- Icon feedback (changes based on selection)

**Usage**:
```tsx
import { useEditor } from '@tiptap/react';
import EditorToolbar from '@/components/editor/EditorToolbar';

const editor = useEditor({ extensions: [...] });

<EditorToolbar editor={editor} />
```

**Styling**: Material UI with custom theme integration

---

### TipTapEditor.css

**File**: `src/components/editor/TipTapEditor.css`

**Purpose**: Notion-like styling for the TipTap editor

**Features**:
- **Block-based styling**: Clean, modern editor appearance
- **Theme-aware**: Supports light and dark modes via `data-theme` attribute
- **Typography**: Proper heading, paragraph, and list styling
- **Code blocks**: Syntax-highlighted code block styling
- **Blockquotes**: Styled quote blocks
- **Placeholder**: Custom placeholder styling
- **Selection**: Custom selection colors

**Key Styles**:
- `.tiptap-editor` - Main editor container
- `.tiptap-bullet-list`, `.tiptap-ordered-list` - List styling
- `.tiptap-code-block` - Code block styling
- `.tiptap-blockquote` - Quote styling
- `.tiptap-is-empty` - Placeholder styling

---

## Custom Hooks

### useAutoSave

**File**: `src/hooks/useAutoSave.ts`

**Purpose**: Custom hook for auto-saving document content with debouncing

**Interface**:
```typescript
interface UseAutoSaveOptions {
  onSave: (content: DocumentContent, title: string) => Promise<void>;
  debounceMs?: number; // Default: 2000ms
  enabled?: boolean; // Default: true
}
```

**Features**:
- **Debouncing**: Prevents excessive API calls (2s default delay)
- **Automatic cleanup**: Clears timeouts on unmount
- **Error handling**: Catches and logs save errors
- **State management**: Tracks saving state to prevent concurrent saves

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

// Call save when content changes
save(content, title);
```

**Best Practices**:
- Use debounce delay of 1-3 seconds for optimal UX
- Handle errors gracefully in the `onSave` callback
- Disable auto-save during loading or when document is read-only

---

## Provider Components

### SidebarProvider

**File**: `src/components/layout/SidebarContext.tsx`

**Purpose**: Context provider for sidebar state management

**Features**:
- Manages collapsed state (desktop)
- Manages mobile drawer open state
- Persists collapsed state to localStorage
- Provides hooks for sidebar control

**Context Value**:
```typescript
interface SidebarContextType {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  setCollapsed: (collapsed: boolean) => void;
  closeMobileSidebar: () => void;
}
```

**Hook**:
```typescript
const { isCollapsed, toggleSidebar } = useSidebar();
```

**Usage**:
```tsx
// In root layout.tsx
<SidebarProvider>
  {children}
</SidebarProvider>

// In component
const { toggleSidebar } = useSidebar();
```

---

### ReduxProvider

**File**: `src/components/providers/ReduxProvider.tsx`

**Purpose**: Wraps app with Redux Provider

**Props**:
```typescript
interface ReduxProviderProps {
  children: React.ReactNode;
}
```

**Usage**:
```tsx
// In layout.tsx
<ReduxProvider>
  {children}
</ReduxProvider>
```

---

### ThemeProvider

**File**: `src/components/providers/ThemeProvider.tsx`

**Library**: Material UI (ThemeProvider, createTheme)

**Purpose**: Provides theme context and MUI theme

**Features**:
- Light/dark mode support
- Theme persistence in localStorage
- Custom color palette
- Typography configuration
- Component style overrides

**Hook**:
```typescript
const { mode, toggleTheme } = useThemeMode();
```

**Usage**:
```tsx
// In layout.tsx
<ThemeProvider>
  {children}
</ThemeProvider>

// In component
const { toggleTheme } = useThemeMode();
<IconButton onClick={toggleTheme}>
  {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
</IconButton>
```

**Theme Configuration**:
- Primary: `#1D4ED8` (light) / `#2563EB` (dark)
- Secondary: `#F3F4F6` (light) / `#1F2937` (dark)
- Success: `#10B981`
- Error: `#EF4444`
- Custom typography (Inter, Roboto)
- Button and TextField overrides

---

## Component Styling

### Material UI Components
- Button, Input, Modal, Toast use MUI
- Theme-aware via MUI ThemeProvider
- Custom overrides in theme configuration

### Tailwind CSS
- Used for layout and spacing
- Utility classes for responsive design
- Works alongside MUI

### Styling Approach
1. **MUI for Components**: Buttons, inputs, modals, etc.
2. **Tailwind for Layout**: Spacing, grids, responsive utilities
3. **Theme System**: Centralized colors and typography via MUI theme

---

## Component Best Practices

1. **Type Safety**: All components are fully typed with TypeScript
2. **Reusability**: Components accept props for customization
3. **Composition**: Components can be composed together
4. **Accessibility**: Semantic HTML and ARIA attributes
5. **Performance**: Memoization where appropriate
6. **Consistency**: Follow design system and theme

---

## Component Organization Principles

### File Size Guidelines
- **Target**: 100-200 lines per component
- **Maximum**: 300 lines (consider splitting if larger)
- **Refactoring**: Break down large components into smaller, focused ones

### Component Structure
1. **Imports**: External libraries, then internal components
2. **Types/Interfaces**: Component props and local types
3. **Component**: Main component logic
4. **Export**: Default export

### Reusability
- Components accept props for customization
- Use composition over configuration
- Extract common patterns into reusable components
- Separate data from presentation

## Future Components

### Editor Components (Planned)
- `Editor.tsx` - TipTap editor instance
- `Toolbar.tsx` - Formatting toolbar
- `Presence.tsx` - Cursor indicators

### Additional UI Components (Planned)
- `Dropdown.tsx` - Dropdown menu
- `Checkbox.tsx` - Custom checkbox
- `Radio.tsx` - Radio button group
- `Tabs.tsx` - Tab navigation

