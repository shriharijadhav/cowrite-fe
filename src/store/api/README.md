# RTK Query API Setup

This directory contains all RTK Query API slices following Redux Toolkit best practices with **centralized endpoint configuration**.

## Folder Structure

```
src/store/api/
├── endpoints.ts          # 🆕 Centralized endpoint definitions
├── baseApi.ts            # Base API configuration with token interceptor
├── authApi.ts            # Authentication endpoints
├── documentsApi.ts       # Document endpoints
├── index.ts              # Central exports
├── README.md             # This file
├── QUICK_START.md        # Quick reference guide
└── MIGRATION_GUIDE.md    # Guide for switching to real API
```

## Key Features

✅ **Centralized Endpoints** - All API endpoints defined in one place (`endpoints.ts`)  
✅ **Automatic Token Injection** - Tokens automatically attached to all requests  
✅ **Mock/Real API Toggle** - Switch between mock and real API with one flag  
✅ **Type-Safe** - Full TypeScript support  
✅ **Cache Management** - Automatic cache invalidation with tags  
✅ **Easy Migration** - Minimal changes needed when backend is ready  

## Architecture

### 1. Endpoints Configuration (`endpoints.ts`)

**All API endpoints are centralized here** for easy maintenance:

```typescript
export const ENDPOINTS = {
  auth: {
    signUp: '/auth/register',
    signIn: '/auth/login',
    logout: '/auth/logout',
    checkAuthStatus: '/auth/me',
  },
  documents: {
    list: '/documents',
    create: '/documents',
    getById: (id: string) => `/documents/${id}`,
    update: (id: string) => `/documents/${id}`,
  },
};
```

**Benefits:**
- Single source of truth for all endpoints
- Easy to update when backend URLs change
- Type-safe endpoint references
- Better maintainability

### 2. Base API (`baseApi.ts`)

The base API provides:
- **Token Interceptor**: Automatically attaches `Authorization: Bearer <token>` header
- **Mock/Real Toggle**: Switches between mock and real API based on `API_CONFIG.isMock`
- **Cache Tags**: Defines tag types for cache invalidation
- **Base URL**: Configurable via `NEXT_PUBLIC_API_URL` environment variable

### 3. API Slices

Each feature has its own API slice that:
- Uses centralized endpoints from `endpoints.ts`
- Automatically switches between mock and real API
- Handles caching and invalidation
- Provides typed hooks for components

**Current API Slices:**
- `authApi`: Authentication (sign up, sign in, logout, check status)
- `documentsApi`: Documents (create, update, get list, get single)

## Usage Examples

### Authentication

```typescript
import { useSignInMutation, useSignUpMutation } from '@/store/api';

function LoginPage() {
  const [signIn, { isLoading, error }] = useSignInMutation();

  const handleSubmit = async (credentials) => {
    try {
      const result = await signIn(credentials).unwrap();
      // Tokens automatically stored in localStorage
      // Redux state automatically updated
    } catch (error) {
      // Handle error
    }
  };
}
```

### Documents

```typescript
import { 
  useGetDocumentsQuery, 
  useCreateDocumentMutation,
  useUpdateDocumentMutation 
} from '@/store/api';

function DocumentsPage() {
  // Automatically cached and refetched when needed
  const { data: documents, isLoading } = useGetDocumentsQuery();
  
  const [createDocument] = useCreateDocumentMutation();
  const [updateDocument] = useUpdateDocumentMutation();

  const handleCreate = async () => {
    const newDoc = await createDocument({ 
      title: 'New Document',
      content: { type: 'doc', content: [] }
    }).unwrap();
    // Cache automatically invalidated, list refetched
  };
}
```

## Switching to Real Backend

**It's incredibly simple!** Just update one file:

### Step 1: Update `endpoints.ts`

```typescript
// src/store/api/endpoints.ts
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.cowrite.com',
  isMock: false, // 👈 Change this to false
} as const;
```

### Step 2: Update endpoint URLs (if needed)

```typescript
// src/store/api/endpoints.ts
export const ENDPOINTS = {
  auth: {
    signUp: '/auth/register',  // 👈 Update if your backend uses different paths
    signIn: '/auth/login',
    // ...
  },
  // ...
};
```

### Step 3: Set environment variable

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

**That's it!** All API calls will now use real HTTP requests. No other code changes needed.

See [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) for detailed migration instructions.

## Best Practices

### 1. Cache Tags

Use tags for automatic cache invalidation:

```typescript
// Define tags
tagTypes: ['User', 'Document', 'Documents']

// Provide tags (for queries)
providesTags: ['Documents']

// Invalidate tags (for mutations)
invalidatesTags: ['Documents']
```

### 2. Query vs Mutation

- **Query**: GET requests (read data) - automatically cached
- **Mutation**: POST/PUT/DELETE (modify data) - invalidates cache

### 3. Cache Invalidation

```typescript
// Invalidate all documents
invalidatesTags: ['Documents']

// Invalidate specific document
invalidatesTags: [{ type: 'Document', id: '123' }]

// Invalidate multiple tags
invalidatesTags: ['Documents', 'User']
```

### 4. Error Handling

RTK Query automatically handles errors:

```typescript
const { data, error, isLoading } = useGetDocumentsQuery();

if (error) {
  // Handle error
  console.error('Failed to fetch documents:', error);
}
```

### 5. Loading States

```typescript
const { data, isLoading, isFetching } = useGetDocumentsQuery();

// isLoading: true on first load
// isFetching: true on any fetch (including refetch)
```

## Mock Mode

In mock mode (`API_CONFIG.isMock: true`):
- ✅ All requests are logged to console with detailed info
- ✅ Mock data is returned after simulated network delay
- ✅ Tokens are stored in localStorage (same as real API)
- ✅ Perfect for development without backend
- ✅ Easy to test different scenarios

**Console Output Example:**
```
📝 [RTK Query] Sign Up Request - MOCK API
  🔗 Endpoint: /auth/register
  👤 Name: John Doe
  📧 Email: john@example.com
  🔑 Password: ••••••••
  📦 Full Payload: { ... }
```

## Token Management

Tokens are automatically:
- ✅ Attached to all requests via `prepareHeaders` in `baseApi.ts`
- ✅ Stored in localStorage on login/signup
- ✅ Cleared on logout
- ✅ Retrieved from localStorage for each request

**No manual header management needed!**

## Adding New Endpoints

### Step 1: Add endpoint to `endpoints.ts`

```typescript
export const ENDPOINTS = {
  // ... existing endpoints
  users: {
    profile: '/users/profile',
    updateProfile: '/users/profile',
  },
};
```

### Step 2: Create API slice (or add to existing)

```typescript
// usersApi.ts
import { baseApi } from './baseApi';
import { ENDPOINTS, API_CONFIG } from './endpoints';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      ...(API_CONFIG.isMock
        ? {
            queryFn: async () => {
              // Mock implementation
              return { data: mockUser };
            },
          }
        : {
            query: () => ({
              url: ENDPOINTS.users.profile,
              method: 'GET',
            }),
          }),
      providesTags: ['User'],
    }),
  }),
});
```

### Step 3: Export hooks

```typescript
// usersApi.ts
export const { useGetProfileQuery } = usersApi;
```

### Step 4: Export from `index.ts`

```typescript
// index.ts
export { usersApi } from './usersApi';
export { useGetProfileQuery } from './usersApi';
```

## Type Safety

All endpoints are fully typed:

```typescript
// Request types
signIn: builder.mutation<AuthResponse, LoginCredentials>

// Response type: AuthResponse
// Request type: LoginCredentials
```

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

The base URL is used when `API_CONFIG.isMock` is `false`.

## Troubleshooting

### Endpoints not updating?

Make sure you're importing from `endpoints.ts`:
```typescript
import { ENDPOINTS } from '@/store/api/endpoints';
```

### Mock mode still active?

Check `endpoints.ts`:
```typescript
export const API_CONFIG = {
  isMock: false, // Should be false for real API
} as const;
```

### Tokens not being sent?

Check that tokens are in localStorage:
```typescript
localStorage.getItem('accessToken');
```

## Resources

- [Redux Toolkit Query Docs](https://redux-toolkit.js.org/rtk-query/overview)
- [Quick Start Guide](./QUICK_START.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
