# CoWrite-FE Architecture

## Overview

CoWrite-FE is a modern, collaborative writing platform built with Next.js 16, React 19, TypeScript, Redux Toolkit, Material UI, and Tailwind CSS. The application follows a feature-based architecture with clear separation of concerns, type safety, and scalable state management.

## Technology Stack

- **Framework**: Next.js 16.0.7 (App Router)
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5
- **State Management**: Redux Toolkit 2.11.0
- **UI Components**: Material UI 7.3.6
- **Styling**: Tailwind CSS 4 + MUI Theme
- **Build Tool**: Next.js (Turbopack)

## Project Structure

```mermaid
graph TB
    subgraph Root["📦 cowrite-fe/"]
        Root --> Src["src/"]
        Root --> Docs["docs/"]
        Root --> Public["public/"]
        Root --> Config["Config Files"]
    end
    
    subgraph Src["📁 src/"]
        Src --> App["app/ - Next.js App Router"]
        Src --> Components["components/ - React Components"]
        Src --> Store["store/ - Redux State"]
        Src --> Lib["lib/ - Core Utilities"]
        Src --> Types["types/ - TypeScript Types"]
    end
    
    subgraph App["📁 app/"]
        App --> AuthRoutes["(auth)/ - Auth Routes"]
        App --> DocsRoutes["(docs)/ - Document Routes"]
        App --> Pages["page.tsx - Landing"]
        App --> Layout["layout.tsx - Root Layout"]
        App --> Error["error.tsx - Error Boundary"]
        App --> Loading["loading.tsx - Loading State"]
        App --> NotFound["not-found.tsx - 404 Page"]
    end
    
    subgraph Components["📁 components/"]
        Components --> UI["ui/ - UI Components"]
        Components --> Layout["layout/ - Layout Components"]
        Components --> Landing["landing/ - Landing Page Components"]
        Components --> Auth["auth/ - Auth Components"]
        Components --> Providers["providers/ - Context Providers"]
    end
    
    subgraph Store["📁 store/"]
        Store --> Slices["slices/ - Redux Slices"]
        Store --> Selectors["selectors/ - Memoized Selectors"]
        Store --> StoreFile["store.ts - Store Config"]
        Store --> Hooks["hooks.ts - Typed Hooks"]
    end
    
    subgraph Lib["📁 lib/"]
        Lib --> Services["services/ - API Services"]
    end
```

## Folder Structure

```
cowrite-fe/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth route group
│   │   │   ├── login/         # /login
│   │   │   └── register/      # /register
│   │   ├── (docs)/            # Docs route group
│   │   │   └── [id]/          # /[id] - Document editor
│   │   ├── docs/              # /docs - Dashboard
│   │   ├── profile/            # /profile - User profile
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # / - Landing page
│   │   ├── loading.tsx         # Global loading
│   │   ├── error.tsx           # Error boundary
│   │   ├── not-found.tsx       # 404 page
│   │   └── globals.css         # Global styles
│   │
│   ├── components/             # React Components
│   │   ├── ui/                 # UI Primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Toast.tsx
│   │   ├── layout/             # Layout Components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── SidebarContext.tsx
│   │   │   └── Footer.tsx
│   │   ├── landing/            # Landing Page Components
│   │   │   ├── AnimatedBackground.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── CTASection.tsx
│   │   │   └── landing.data.ts
│   │   ├── auth/               # Auth Components
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── PublicRoute.tsx
│   │   │   └── AuthInitializer.tsx
│   │   ├── docs/               # Document Components
│   │   │   ├── DocumentCard.tsx
│   │   │   ├── DocumentListItem.tsx
│   │   │   ├── DocumentsGrid.tsx
│   │   │   ├── DocumentsList.tsx
│   │   │   ├── DocumentHeader.tsx
│   │   │   ├── StatsCard.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── ViewToggle.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── SidebarDocumentItem.tsx
│   │   ├── editor/             # Editor Components
│   │   │   ├── TipTapEditor.tsx
│   │   │   ├── EditorToolbar.tsx
│   │   │   └── TipTapEditor.css
│   │   └── providers/          # Context Providers
│   │       ├── ReduxProvider.tsx
│   │       └── ThemeProvider.tsx
│   │
│   ├── store/                  # Redux Toolkit
│   │   ├── api/                # RTK Query API slices
│   │   │   ├── baseApi.ts      # Base API with token interceptor
│   │   │   ├── authApi.ts      # Authentication endpoints
│   │   │   ├── documentsApi.ts # Document endpoints
│   │   │   └── index.ts        # Central exports
│   │   ├── slices/             # Redux slices (local state)
│   │   │   └── authSlice.ts
│   │   ├── selectors/          # Memoized selectors
│   │   │   └── authSelectors.ts
│   │   ├── store.ts            # Store configuration
│   │   └── hooks.ts            # Typed Redux hooks
│   │
│   ├── lib/                    # Core Utilities
│   │   └── services/
│   │       ├── api-client.ts
│   │       └── auth-service.ts
│   │
│   ├── hooks/                  # Custom React Hooks
│   │   └── useAutoSave.ts
│   └── types/                  # TypeScript Types
│       ├── auth.types.ts
│       ├── docs.types.ts
│       └── editor.types.ts
│
├── docs/                       # Documentation
├── public/                     # Static Assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## Architecture Principles

### 1. App Router Structure (`src/app`)

Next.js 16 App Router provides file-based routing with special files:

- **`page.tsx`**: Route pages (one per route)
- **`layout.tsx`**: Shared layouts
- **`loading.tsx`**: Loading UI
- **`error.tsx`**: Error boundaries
- **`not-found.tsx`**: 404 pages

**Route Groups**: Folders wrapped in parentheses `(group)` organize routes without affecting URLs.

**Current Routes**:
- `/` → Landing page (redirects to `/docs` if authenticated)
- `/login` → Login page
- `/register` → Register page
- `/docs` → Documents dashboard (protected)
- `/[id]` → Document editor (protected, dynamic route)
- `/profile` → User profile (protected)
- `/404` → Not found page
- Global `loading.tsx` and `error.tsx`

### 2. Component Organization (`src/components`)

Components are organized by purpose:

- **`ui/`**: Reusable UI primitives (Button, Input, Modal, Toast)
- **`layout/`**: Page structure components (Navbar, Sidebar, Footer, SidebarContext)
- **`landing/`**: Landing page section components (HeroSection, FeaturesSection, etc.)
- **`auth/`**: Authentication-related components (ProtectedRoute, PublicRoute, AuthInitializer)
- **`docs/`**: Document management components (DocumentCard, DocumentsGrid, etc.)
- **`editor/`**: TipTap rich text editor components (TipTapEditor, EditorToolbar)
- **`providers/`**: Context providers (ReduxProvider, ThemeProvider, SidebarProvider)

**Component Best Practices**:
- Single Responsibility Principle: Each component has one clear purpose
- File size: Components kept under 200-300 lines for maintainability
- Separation of concerns: Data separated from presentation (e.g., `landing.data.ts`)
- Reusability: Components designed to be reusable and composable
- Responsive design: All components follow mobile-first approach
- Type safety: All components fully typed with TypeScript

All components use TypeScript and follow consistent naming conventions.

### 3. State Management (`src/store`)

Redux Toolkit provides centralized state management:

- **`store.ts`**: Store configuration with RTK Query middleware
- **`api/`**: RTK Query API slices for server state
- **`slices/`**: Feature-based Redux slices for local state
- **`selectors/`**: Memoized selectors for efficient state access
- **`hooks.ts`**: Typed Redux hooks (`useAppDispatch`, `useAppSelector`)

**RTK Query APIs**:
- `authApi`: Authentication endpoints (sign up, sign in, logout, check status)
- `documentsApi`: Document endpoints (create, update, get list, get single)

**Redux Slices**:
- `authSlice`: Authentication state (user, tokens, auth status)

**Best Practices**:
- Use RTK Query for server state (API calls)
- Use Redux slices for local UI state
- Automatic caching and invalidation with RTK Query
- Token interceptor automatically attaches auth headers

### 4. Service Layer (`src/lib/services`)

Services handle API communication and business logic:

- **`api-client.ts`**: Base HTTP client with request/response handling
- **`auth-service.ts`**: Authentication service (login, register, logout)

Services are designed to be easily replaceable with real API endpoints.

### 5. Type Safety (`src/types`)

Centralized TypeScript definitions ensure type safety across the application:

- **`auth.types.ts`**: Authentication-related types (User, AuthState, Credentials)

### 6. Styling Architecture

**Material UI (MUI)**:
- Primary component library
- Theme system with light/dark mode
- Component customization via theme overrides

**Tailwind CSS**:
- Utility-first CSS for layout and spacing
- Custom styles and responsive design
- Works alongside MUI

**Theme System**:
- Light/Dark mode toggle
- Consistent color palette
- Typography system
- Responsive breakpoints

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Component
    participant Redux
    participant Service
    participant API
    
    User->>Component: User Action
    Component->>Redux: Dispatch Action
    Redux->>Service: Call Service Method
    Service->>API: HTTP Request
    API-->>Service: Response
    Service-->>Redux: Update State
    Redux-->>Component: State Change
    Component-->>User: UI Update
```

## Component Hierarchy

```mermaid
graph TD
    RootLayout["RootLayout"]
    RootLayout --> ThemeProvider["ThemeProvider"]
    ThemeProvider --> ReduxProvider["ReduxProvider"]
    ReduxProvider --> AppRouter["App Router"]
    
    AppRouter --> LandingPage["Landing Page"]
    AppRouter --> LoginPage["Login Page"]
    AppRouter --> RegisterPage["Register Page"]
    AppRouter --> DocsPage["Docs Dashboard"]
    AppRouter --> EditorPage["Document Editor"]
    AppRouter --> ProfilePage["Profile Page"]
    
    LandingPage --> Header["Header"]
    LandingPage --> AnimatedBG["AnimatedBackground"]
    LandingPage --> HeroSection["HeroSection"]
    LandingPage --> FeaturesSection["FeaturesSection"]
    LandingPage --> StatsSection["StatsSection"]
    LandingPage --> TestimonialsSection["TestimonialsSection"]
    LandingPage --> CTASection["CTASection"]
    LandingPage --> Footer["Footer"]
    
    FeaturesSection --> LandingData["landing.data.ts"]
    TestimonialsSection --> LandingData
    StatsSection --> LandingData
    
    DocsPage --> Header
    DocsPage --> Sidebar["Sidebar"]
    
    EditorPage --> Header
    EditorPage --> Sidebar
    
    Header --> Navbar["Navbar"]
    Navbar --> Button["Button"]
    Navbar --> ThemeToggle["Theme Toggle"]
    
    LoginPage --> Input["Input"]
    LoginPage --> Button
    
    DocsPage --> Button
    DocsPage --> Input
```

## Authentication Flow

```mermaid
stateDiagram-v2
    [*] --> Unauthenticated
    Unauthenticated --> Login: User Logs In
    Unauthenticated --> Register: User Registers
    Login --> Authenticating: Submit Credentials
    Register --> Authenticating: Submit Credentials
    Authenticating --> Authenticated: Success
    Authenticating --> Unauthenticated: Failure
    Authenticated --> Unauthenticated: Logout
    Authenticated --> ProtectedRoute: Access Protected Page
    ProtectedRoute --> Unauthenticated: Not Authenticated
    ProtectedRoute --> Authenticated: Authenticated
```

## Color Palette

### Light Mode
- **Primary**: `#1D4ED8` (Blue)
- **Secondary**: `#F3F4F6` (Light Gray)
- **Accent**: `#10B981` (Green)
- **Error**: `#EF4444` (Red)
- **Text Primary**: `#111827` (Dark Gray)
- **Text Secondary**: `#6B7280` (Medium Gray)
- **Background**: `#FFFFFF` (White)

### Dark Mode
- **Primary**: `#2563EB` (Lighter Blue)
- **Secondary**: `#1F2937` (Dark Gray)
- **Accent**: `#10B981` (Green)
- **Error**: `#EF4444` (Red)
- **Text Primary**: `#F9FAFB` (Light Gray)
- **Text Secondary**: `#9CA3AF` (Medium Gray)
- **Background**: `#111827` (Dark)

## Typography

- **Font Family**: Inter, Roboto, system-ui, sans-serif
- **Headings**:
  - H1: 3rem, 700 weight
  - H2: 2.25rem, 700 weight
  - H3: 1.875rem, 600 weight
- **Body**: 1rem, normal weight
- **Small**: 0.875rem, normal weight

## Best Practices

1. **Type Safety**: All components and functions are typed with TypeScript
2. **Separation of Concerns**: UI, business logic, and state management are separated
3. **Reusability**: Components are designed to be reusable across the application
4. **Error Handling**: Comprehensive error handling at service and component levels
5. **Performance**: Memoized selectors, lazy loading, and optimized re-renders
6. **Accessibility**: Semantic HTML and ARIA attributes where needed
7. **Code Organization**: Feature-based structure for scalability
8. **Component Size**: Components kept under 200-300 lines for maintainability
9. **Single Responsibility**: Each component has one clear purpose
10. **Data Separation**: Data constants separated from presentation components

## Future Enhancements

- Feature modules (`src/features/`) for auth, documents, collaboration
- Additional Redux slices for documents and collaboration
- TipTap editor integration
- Real-time collaboration features
- API route handlers in `src/app/api/`
- Additional utility functions and helpers

