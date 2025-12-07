# CoWrite-FE Architecture Diagram

```mermaid
flowchart TB
    subgraph AppRouter["📁 src/app - Next.js App Router"]
        direction TB
        Routes["Routes<br/>(page.tsx files)"]
        Layouts["Layouts<br/>(layout.tsx files)"]
        Loading["Loading States<br/>(loading.tsx)"]
        Error["Error Boundaries<br/>(error.tsx)"]
        API["API Routes<br/>(api/ directory)"]
        
        Routes --> Layouts
        Routes --> Loading
        Routes --> Error
    end

    subgraph Components["🧩 src/components - UI Components"]
        direction TB
        EditorComponents["Editor Components"]
        EditorComponents --> EditorCore["Editor.tsx<br/>(TipTap Instance)"]
        EditorComponents --> Toolbar["Toolbar.tsx<br/>(Formatting Controls)"]
        EditorComponents --> Presence["Presence.tsx<br/>(Cursor Indicators)"]
        
        UIComponents["UI Components"]
        UIComponents --> Button["Button.tsx"]
        UIComponents --> Input["Input.tsx"]
        UIComponents --> Toast["Toast.tsx"]
        UIComponents --> Modal["Modal.tsx"]
        
        LayoutComponents["Layout Components"]
        LayoutComponents --> Header["Header.tsx"]
        LayoutComponents --> Sidebar["Sidebar.tsx"]
        LayoutComponents --> Footer["Footer.tsx"]
    end

    subgraph Features["🎯 src/features - Feature Modules"]
        direction TB
        Auth["auth/"]
        Auth --> AuthComponents["Auth Components"]
        Auth --> AuthHooks["Auth Hooks"]
        Auth --> AuthUtils["Auth Utils"]
        
        Documents["documents/"]
        Documents --> DocComponents["Document Components"]
        Documents --> DocHooks["Document Hooks"]
        Documents --> DocUtils["Document Utils"]
        
        Collaboration["collaboration/"]
        Collaboration --> CollabComponents["Collaboration Components"]
        Collaboration --> CollabHooks["Collaboration Hooks"]
        Collaboration --> CollabUtils["Collaboration Utils"]
    end

    subgraph Core["⚙️ src/lib - Core Utilities"]
        direction TB
        Services["Services"]
        Services --> ApiClient["api-client.ts<br/>(HTTP Client)"]
        Services --> AuthService["auth-service.ts"]
        Services --> DocService["document-service.ts"]
        Services --> CollabService["collaboration-service.ts"]
        
        Utils["Utilities"]
        Utils --> Constants["constants.ts"]
        Utils --> Helpers["helpers.ts"]
        Utils --> Validators["validators.ts"]
        
        Config["Configuration"]
        Config --> Env["env.ts<br/>(Environment Variables)"]
        Config --> ConfigFile["config.ts"]
    end

    subgraph State["🔄 Redux Toolkit State Management"]
        direction TB
        Store["src/store"]
        Store --> StoreConfig["store.ts<br/>(Store Configuration)"]
        Store --> RootReducer["rootReducer.ts"]
        Store --> StoreTypes["store.types.ts"]
        
        Slices["src/store/slices"]
        Slices --> AuthSlice["authSlice.ts<br/>(Auth State)"]
        Slices --> DocSlice["documentSlice.ts<br/>(Document State)"]
        Slices --> CollabSlice["collaborationSlice.ts<br/>(Collaboration State)"]
        Slices --> EditorSlice["editorSlice.ts<br/>(Editor State)"]
        Slices --> UISlice["uiSlice.ts<br/>(UI State)"]
        
        Selectors["src/store/selectors"]
        Selectors --> AuthSelectors["authSelectors.ts"]
        Selectors --> DocSelectors["documentSelectors.ts"]
        Selectors --> CollabSelectors["collaborationSelectors.ts"]
        Selectors --> EditorSelectors["editorSelectors.ts"]
        
        Hooks["src/store/hooks.ts<br/>(Typed Redux Hooks)"]
        
        StoreConfig --> RootReducer
        RootReducer --> Slices
        Hooks --> StoreConfig
    end

    subgraph Types["📝 Type Definitions"]
        direction TB
        SharedTypes["src/types"]
        SharedTypes --> ApiTypes["api.types.ts"]
        SharedTypes --> DocumentTypes["document.types.ts"]
        SharedTypes --> UserTypes["user.types.ts"]
        SharedTypes --> EditorTypes["editor.types.ts"]
    end

    subgraph Styles["🎨 Styling"]
        direction TB
        GlobalStyles["src/app/globals.css"]
        TailwindConfig["tailwind.config.ts"]
        CSSModules["Component Styles<br/>(*.module.css)"]
    end

    %% Data Flow Connections
    Routes -->|Uses| Components
    Components -->|Uses| Features
    Features -->|Uses| Core
    Features -->|Uses| State
    Features -->|Uses| Types
    
    Components -->|Dispatches Actions| State
    Components -->|Selects State| State
    Components -->|Uses| Types
    Components -->|Uses| Styles
    
    API -->|Calls| Core
    Core -->|Uses| Types
    State -->|Uses| Types
    Slices -->|Calls Async| Core
    
    Hooks -->|Typed Wrappers| StoreConfig
    Selectors -->|Reads| Slices
    Selectors -->|Uses| Types

    %% Styling
    classDef appRouter fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    classDef components fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef features fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef core fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef state fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef types fill:#e0f2f1,stroke:#004d40,stroke-width:2px
    classDef styles fill:#f1f8e9,stroke:#33691e,stroke-width:2px

    class AppRouter,Routes,Layouts,Loading,Error,API appRouter
    class Components,EditorComponents,UIComponents,LayoutComponents,EditorCore,Toolbar,Presence,Button,Input,Toast,Modal,Header,Sidebar,Footer components
    class Features,Auth,Documents,Collaboration,AuthComponents,AuthHooks,AuthUtils,DocComponents,DocHooks,DocUtils,CollabComponents,CollabHooks,CollabUtils features
    class Core,Services,ApiClient,AuthService,DocService,CollabService,Utils,Constants,Helpers,Validators,Config,Env,ConfigFile core
    class State,Store,StoreConfig,RootReducer,StoreTypes,Slices,AuthSlice,DocSlice,CollabSlice,EditorSlice,UISlice,Selectors,AuthSelectors,DocSelectors,CollabSelectors,EditorSelectors,Hooks state
    class Types,SharedTypes,ApiTypes,DocumentTypes,UserTypes,EditorTypes types
    class Styles,GlobalStyles,TailwindConfig,CSSModules styles
```

## Architecture Principles

### 1. **App Router Structure** (`src/app`)
- Routes: Page components (`page.tsx`)
- Layouts: Shared layouts (`layout.tsx`)
- Loading: Loading UI (`loading.tsx`)
- Error: Error boundaries (`error.tsx`)
- API: Server-side API routes (`api/`)
- **Route Groups**: Use parentheses `(group)` for organization without affecting URLs
  - Only one `page.tsx` can exist at the root level (`/`)
  - Route groups are useful for shared layouts and organization
- **Authentication Flow**:
  - `/` → Landing page (checks auth, redirects to `/docs` if authenticated)
  - `/login` → Login page
  - `/register` → Register/Signup page
  - `/docs` → Docs Dashboard (protected route, requires authentication)
  - `/[id]` → Document editor (protected route, requires authentication)

### 2. **Component Organization** (`src/components`)
- **Editor Components**: TipTap editor and related UI
- **UI Components**: Reusable UI primitives (Button, Input, etc.)
- **Layout Components**: Page structure components

### 3. **Feature-Based Modules** (`src/features`)
- Self-contained feature modules (auth, documents, collaboration)
- Each feature contains its own components, hooks, and utilities
- Promotes code organization and reusability

### 4. **Core Utilities** (`src/lib`)
- **Services**: API clients and business logic
- **Utils**: Helper functions and constants
- **Config**: Environment and app configuration

### 5. **State Management (Redux Toolkit)**
- **Store**: Centralized Redux store configuration
- **Slices**: Feature-based Redux slices (auth, documents, collaboration, editor, UI)
- **Selectors**: Memoized selectors for efficient state access
- **Typed Hooks**: Type-safe Redux hooks (`useAppDispatch`, `useAppSelector`)
- **Async Actions**: Thunks for async operations and API calls
- Separation of concerns: UI components dispatch actions and select state

### 6. **Type Safety** (`src/types`)
- Centralized TypeScript type definitions
- Shared across features and layers

### 7. **Styling**
- Global styles in `globals.css`
- Tailwind CSS for utility-first styling
- CSS Modules for component-specific styles when needed

## Redux Toolkit Setup

### Store Structure
```typescript
// store/store.ts
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import documentReducer from './slices/documentSlice'
// ... other reducers

export const store = configureStore({
  reducer: {
    auth: authReducer,
    documents: documentReducer,
    // ... other reducers
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

### Typed Hooks
```typescript
// store/hooks.ts
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
```

### Slice Example
```typescript
// store/slices/documentSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { documentService } from '@/lib/services/document-service'

export const fetchDocument = createAsyncThunk(
  'documents/fetchDocument',
  async (id: string) => {
    return await documentService.getDocument(id)
  }
)

const documentSlice = createSlice({
  name: 'documents',
  initialState: { /* ... */ },
  reducers: { /* ... */ },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocument.pending, (state) => { /* ... */ })
      .addCase(fetchDocument.fulfilled, (state, action) => { /* ... */ })
      .addCase(fetchDocument.rejected, (state, action) => { /* ... */ })
  },
})
```

### Selectors
```typescript
// store/selectors/documentSelectors.ts
import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../store'

const selectDocuments = (state: RootState) => state.documents

export const selectDocumentById = createSelector(
  [selectDocuments, (state: RootState, id: string) => id],
  (documents, id) => documents.items.find(doc => doc.id === id)
)
```

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group (organizational only)
│   │   ├── login/         # /login - Login page
│   │   └── register/      # /register - Register/Signup page
│   ├── (docs)/            # Docs route group (organizational only)
│   │   └── [id]/          # /[id] - Document editor (dynamic route)
│   ├── docs/              # /docs - Docs Dashboard (authenticated users)
│   ├── profile/           # /profile - Profile/Settings
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # / - Landing page (redirects to /docs if authenticated)
│   ├── loading.tsx        # Global loading state
│   ├── error.tsx          # Global error boundary
│   └── not-found.tsx      # 404 page
├── components/            # Shared UI components
│   ├── editor/           # Editor-specific components
│   ├── ui/               # Reusable UI primitives
│   └── layout/           # Layout components
├── features/              # Feature modules
│   ├── auth/
│   ├── documents/
│   └── collaboration/
├── lib/                   # Core utilities
│   ├── services/         # API services
│   ├── utils/            # Helper functions
│   └── config/           # Configuration
├── store/                 # Redux Toolkit store
│   ├── slices/           # Redux slices (authSlice, documentSlice, etc.)
│   ├── selectors/        # Memoized selectors
│   ├── hooks.ts          # Typed Redux hooks
│   ├── store.ts          # Store configuration
│   └── rootReducer.ts    # Root reducer
├── hooks/                 # Custom React hooks (non-Redux)
├── types/                 # TypeScript type definitions
└── styles/                # Additional styles (if needed)
```

