# Redux Toolkit Documentation

This document describes the Redux Toolkit setup, slices, selectors, and usage patterns in CoWrite-FE.

## Redux Architecture

```mermaid
graph TB
    subgraph Store["Redux Store"]
        StoreConfig["store.ts<br/>Store Configuration"]
        RootState["RootState Type"]
        AppDispatch["AppDispatch Type"]
    end
    
    subgraph Slices["Redux Slices"]
        AuthSlice["authSlice.ts<br/>Authentication State"]
        DocSlice["documentSlice.ts<br/>(Planned)"]
        CollabSlice["collaborationSlice.ts<br/>(Planned)"]
    end
    
    subgraph Selectors["Selectors"]
        AuthSelectors["authSelectors.ts<br/>Auth Selectors"]
        DocSelectors["documentSelectors.ts<br/>(Planned)"]
    end
    
    subgraph Hooks["Typed Hooks"]
        UseAppDispatch["useAppDispatch"]
        UseAppSelector["useAppSelector"]
    end
    
    StoreConfig --> Slices
    Slices --> Selectors
    Selectors --> Hooks
    Hooks --> Components["React Components"]
```

## Store Configuration

### Store Setup

**File**: `src/store/store.ts`

```typescript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Store Provider

**File**: `src/components/providers/ReduxProvider.tsx`

```typescript
'use client';

import { Provider } from 'react-redux';
import { store } from '@/store/store';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
```

**Usage**: Wrapped in root layout

---

## Typed Hooks

### Hook Definitions

**File**: `src/store/hooks.ts`

```typescript
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

### Usage

```typescript
import { useAppDispatch, useAppSelector } from '@/store/hooks';

function MyComponent() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  
  const handleAction = () => {
    dispatch(someAction());
  };
}
```

---

## Auth Slice

### Slice Definition

**File**: `src/store/slices/authSlice.ts`

### State Shape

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

### Initial State

```typescript
const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};
```

### Async Thunks

#### loginUser

```typescript
export const loginUser = createAsyncThunk<
  AuthResponse,
  LoginCredentials,
  { rejectValue: string }
>(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Login failed'
      );
    }
  }
);
```

**Usage**:
```typescript
dispatch(loginUser({ email, password }));
```

#### registerUser

```typescript
export const registerUser = createAsyncThunk<
  AuthResponse,
  RegisterCredentials,
  { rejectValue: string }
>(
  'auth/registerUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.register(credentials);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Registration failed'
      );
    }
  }
);
```

#### logoutUser

```typescript
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await authService.logout();
});
```

#### checkAuthStatus

```typescript
export const checkAuthStatus = createAsyncThunk(
  'auth/checkAuthStatus',
  async () => {
    return await authService.checkAuthStatus();
  }
);
```

### Reducers

#### Synchronous Reducers

```typescript
reducers: {
  clearError: (state) => {
    state.error = null;
  },
  setUser: (state, action: PayloadAction<AuthState['user']>) => {
    state.user = action.payload;
    state.isAuthenticated = !!action.payload;
  },
}
```

### Extra Reducers

Handles async thunk states (pending, fulfilled, rejected):

```typescript
extraReducers: (builder) => {
  // Login
  builder
    .addCase(loginUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    })
    .addCase(loginUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      state.error = null;
    })
    .addCase(loginUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || 'Login failed';
      state.isAuthenticated = false;
    });
}
```

---

## Selectors

### Auth Selectors

**File**: `src/store/selectors/authSelectors.ts`

```typescript
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../store';

const selectAuthState = (state: RootState) => state.auth;

export const selectIsAuthenticated = createSelector(
  [selectAuthState],
  (auth) => auth.isAuthenticated
);

export const selectCurrentUser = createSelector(
  [selectAuthState],
  (auth) => auth.user
);

export const selectAuthLoading = createSelector(
  [selectAuthState],
  (auth) => auth.isLoading
);

export const selectAuthError = createSelector(
  [selectAuthState],
  (auth) => auth.error
);

export const selectAccessToken = createSelector(
  [selectAuthState],
  (auth) => auth.accessToken
);
```

### Usage

```typescript
import { 
  selectIsAuthenticated, 
  selectCurrentUser 
} from '@/store/selectors/authSelectors';

function MyComponent() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
}
```

### Selector Benefits

1. **Memoization**: Prevents unnecessary re-renders
2. **Type Safety**: Fully typed with TypeScript
3. **Reusability**: Can be used across components
4. **Performance**: Only recomputes when dependencies change

---

## Usage Patterns

### Dispatching Actions

```typescript
import { useAppDispatch } from '@/store/hooks';
import { loginUser, clearError } from '@/store/slices/authSlice';

function LoginPage() {
  const dispatch = useAppDispatch();
  
  const handleLogin = async () => {
    dispatch(clearError());
    dispatch(loginUser({ email, password }));
  };
}
```

### Selecting State

```typescript
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/selectors/authSelectors';

function MyComponent() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  
  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }
  
  return <ProtectedContent />;
}
```

### Handling Async Actions

```typescript
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser } from '@/store/slices/authSlice';
import { selectIsAuthenticated, selectAuthLoading } from '@/store/selectors/authSelectors';

function LoginPage() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push('/docs');
    }
  }, [isAuthenticated, isLoading]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };
}
```

---

## Redux Flow Diagram

```mermaid
sequenceDiagram
    participant Component
    participant Dispatch
    participant Thunk
    participant Service
    participant Reducer
    participant Selector
    participant Component2
    
    Component->>Dispatch: dispatch(action)
    Dispatch->>Thunk: Execute async thunk
    Thunk->>Service: Call service method
    Service-->>Thunk: Return data
    Thunk->>Reducer: Update state (fulfilled)
    Reducer->>Store: State updated
    Store->>Selector: State change
    Selector->>Component2: Re-render with new state
```

---

## Best Practices

### 1. Use Typed Hooks

Always use `useAppDispatch` and `useAppSelector`:

```typescript
// ✅ Good
const dispatch = useAppDispatch();
const user = useAppSelector(selectCurrentUser);

// ❌ Bad
const dispatch = useDispatch();
const user = useSelector((state) => state.auth.user);
```

### 2. Use Selectors

Prefer selectors over direct state access:

```typescript
// ✅ Good
const isAuthenticated = useAppSelector(selectIsAuthenticated);

// ❌ Bad
const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
```

### 3. Handle Loading States

Always check loading states:

```typescript
const isLoading = useAppSelector(selectAuthLoading);

if (isLoading) {
  return <LoadingSpinner />;
}
```

### 4. Handle Errors

Display errors to users:

```typescript
const error = useAppSelector(selectAuthError);

{error && <Alert severity="error">{error}</Alert>}
```

### 5. Clear Errors

Clear errors before new actions:

```typescript
dispatch(clearError());
dispatch(loginUser(credentials));
```

---

## Future Slices (Planned)

### Document Slice

```typescript
interface DocumentsState {
  items: Document[];
  currentDocument: Document | null;
  isLoading: boolean;
  error: string | null;
}

// Planned actions:
- fetchDocuments
- fetchDocument
- createDocument
- updateDocument
- deleteDocument
```

### Collaboration Slice

```typescript
interface CollaborationState {
  activeUsers: User[];
  cursors: CursorPosition[];
  isConnected: boolean;
}

// Planned actions:
- setActiveUsers
- updateCursor
- setConnectionStatus
```

---

## Redux DevTools

Redux DevTools is automatically enabled in development mode. You can:
- Inspect state
- Time-travel debugging
- Action replay
- State export/import

---

## Testing Redux

### Testing Slices

```typescript
import { configureStore } from '@reduxjs/toolkit';
import authReducer, { loginUser } from './authSlice';

describe('authSlice', () => {
  let store: ReturnType<typeof configureStore>;
  
  beforeEach(() => {
    store = configureStore({
      reducer: { auth: authReducer },
    });
  });
  
  it('should handle login', async () => {
    await store.dispatch(loginUser({ email: 'test@example.com', password: 'password' }));
    const state = store.getState();
    expect(state.auth.isAuthenticated).toBe(true);
  });
});
```

---

## Common Patterns

### Loading Pattern

```typescript
const isLoading = useAppSelector(selectAuthLoading);

if (isLoading) {
  return <LoadingSpinner />;
}
```

### Error Pattern

```typescript
const error = useAppSelector(selectAuthError);

{error && (
  <Alert severity="error" onClose={() => dispatch(clearError())}>
    {error}
  </Alert>
)}
```

### Conditional Rendering Pattern

```typescript
const isAuthenticated = useAppSelector(selectIsAuthenticated);

return (
  <>
    {isAuthenticated ? (
      <AuthenticatedContent />
    ) : (
      <UnauthenticatedContent />
    )}
  </>
);
```

