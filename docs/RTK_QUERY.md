# RTK Query Documentation

This document describes the RTK Query setup and best practices for API calls in CoWrite-FE.

## Overview

CoWrite-FE uses **RTK Query** (Redux Toolkit Query) for all API calls. RTK Query provides:
- Automatic caching
- Request deduplication
- Cache invalidation
- Loading and error states
- TypeScript support
- Token management

## Architecture

### Folder Structure

```
src/store/
├── api/                    # RTK Query API slices
│   ├── baseApi.ts         # Base API with token interceptor
│   ├── authApi.ts         # Authentication endpoints
│   ├── documentsApi.ts    # Document endpoints
│   ├── index.ts           # Central exports
│   └── README.md          # API documentation
├── slices/                # Redux slices (for local state)
│   └── authSlice.ts
├── selectors/             # Memoized selectors
│   └── authSelectors.ts
├── store.ts               # Store configuration
└── hooks.ts               # Typed Redux hooks
```

### Why `store/api/`?

The `store/api/` folder is the **recommended location** for RTK Query API slices because:
- Keeps API logic close to Redux store
- Clear separation: `slices/` for local state, `api/` for server state
- Follows Redux Toolkit conventions
- Easy to find and maintain

**Alternative locations** (not recommended):
- `src/lib/services/` - Too generic, mixes with other services
- `src/api/` - Separates from Redux, harder to maintain
- `src/features/*/api/` - Good for large apps, but overkill here

## Base API Configuration

### Token Interceptor

All requests automatically include the auth token:

```typescript
// baseApi.ts
prepareHeaders: (headers, { getState }) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    headers.set('authorization', `Bearer ${token}`);
  }
  return headers;
}
```

**No manual header management needed!** Just use the hooks.

### Mock Mode

Currently in mock mode:
- Logs all requests to console
- Returns mock data after 300ms delay
- Perfect for development without backend

**Switch to real API:**
```typescript
// baseApi.ts
const IS_MOCK = false; // Change this
const API_BASE_URL = 'https://api.cowrite.com'; // Your real URL
```

## API Endpoints

### Authentication API

**Location**: `src/store/api/authApi.ts`

**Endpoints**:
- `signUp` - POST /auth/register
- `signIn` - POST /auth/login
- `logout` - POST /auth/logout
- `checkAuthStatus` - GET /auth/me

**Usage**:
```typescript
import { useSignInMutation, useSignUpMutation } from '@/store/api';

const [signIn, { isLoading, error }] = useSignInMutation();
const result = await signIn({ email, password }).unwrap();
```

### Documents API

**Location**: `src/store/api/documentsApi.ts`

**Endpoints**:
- `createDocument` - POST /documents (create new document)
- `updateDocument` - PUT /documents/:id (update document)
- `getDocuments` - GET /documents (get all documents)
- `getDocument` - GET /documents/:id (get single document)
- `deleteDocument` - DELETE /documents/:id (soft delete - move to trash)
- `getTrashDocuments` - GET /documents/trash (get deleted documents)
- `restoreDocument` - POST /documents/:id/restore (restore from trash)
- `permanentlyDeleteDocument` - DELETE /documents/:id/permanent (permanent delete)
- `shareDocument` - POST /documents/:id/share (share with user)

**Usage**:
```typescript
import { 
  useGetDocumentsQuery,
  useGetDocumentQuery,
  useCreateDocumentMutation,
  useUpdateDocumentMutation,
  useDeleteDocumentMutation,
  useGetTrashDocumentsQuery,
  useRestoreDocumentMutation,
  usePermanentlyDeleteDocumentMutation,
  useShareDocumentMutation
} from '@/store/api';

// Queries (auto-cached)
const { data, isLoading, error } = useGetDocumentsQuery();
const { data: document } = useGetDocumentQuery(documentId);
const { data: trashDocs } = useGetTrashDocumentsQuery();

// Mutations
const [createDocument] = useCreateDocumentMutation();
const [updateDocument] = useUpdateDocumentMutation();
const [deleteDocument] = useDeleteDocumentMutation();
const [shareDocument] = useShareDocumentMutation();
const [restoreDocument] = useRestoreDocumentMutation();
const [permanentlyDeleteDocument] = usePermanentlyDeleteDocumentMutation();

// Usage examples
await createDocument({ title: 'New Doc', content }).unwrap();
await updateDocument({ id, title, content }).unwrap();
await deleteDocument({ id }).unwrap();
await shareDocument({ id, email, role, expiresAt }).unwrap();
await restoreDocument({ id }).unwrap();
await permanentlyDeleteDocument({ id }).unwrap();
```

**Cache Tags**:
- `'Documents'` - For document list
- `'Document'` - For single document
- `'Trash'` - For trash documents

**Automatic Cache Invalidation**:
- Creating/updating/deleting documents invalidates `'Documents'` tag
- Sharing document invalidates `'Document'` tag
- Restoring/permanently deleting invalidates both `'Documents'` and `'Trash'` tags

## Best Practices

### 1. Cache Tags

Use tags for automatic cache invalidation:

```typescript
// Define tags
tagTypes: ['User', 'Document', 'Documents']

// Provide tags (queries)
providesTags: ['Documents']

// Invalidate tags (mutations)
invalidatesTags: ['Documents']
```

### 2. Query vs Mutation

- **Query** (`builder.query`): GET requests, automatically cached
- **Mutation** (`builder.mutation`): POST/PUT/DELETE, invalidates cache

### 3. Cache Invalidation Strategies

```typescript
// Invalidate all documents
invalidatesTags: ['Documents']

// Invalidate specific document
invalidatesTags: [{ type: 'Document', id: '123' }]

// Invalidate multiple
invalidatesTags: ['Documents', { type: 'Document', id: '123' }]
```

### 4. Error Handling

RTK Query provides error states automatically:

```typescript
const { data, error, isLoading, isError } = useGetDocumentsQuery();

if (isError) {
  // Handle error
  console.error(error);
}
```

### 5. Optimistic Updates

For better UX, update cache optimistically:

```typescript
updateDocument: builder.mutation({
  queryFn: async (payload) => { /* ... */ },
  onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
    // Optimistic update
    const patchResult = dispatch(
      documentsApi.util.updateQueryData('getDocuments', undefined, (draft) => {
        const doc = draft.find(d => d.id === arg.id);
        if (doc) {
          Object.assign(doc, arg);
        }
      })
    );
    
    try {
      await queryFulfilled;
    } catch {
      // Rollback on error
      patchResult.undo();
    }
  },
})
```

## Migration from Service Layer

### Before (Service-based)

```typescript
// Old way
import { authService } from '@/lib/services/auth-service';

const handleLogin = async () => {
  const result = await authService.login(credentials);
  dispatch(setUser(result.user));
};
```

### After (RTK Query)

```typescript
// New way
import { useSignInMutation } from '@/store/api';

const [signIn] = useSignInMutation();

const handleLogin = async () => {
  const result = await signIn(credentials).unwrap();
  // User is automatically in cache, no manual dispatch needed
};
```

## Switching to Real Backend

When backend is ready, minimal changes needed:

### Step 1: Update baseApi.ts

```typescript
const IS_MOCK = false;
const API_BASE_URL = 'https://api.cowrite.com';
```

### Step 2: Convert queryFn to query

```typescript
// Before (mock)
createDocument: builder.mutation({
  queryFn: async (payload) => {
    // Mock logic
    return { data: mockData };
  },
}),

// After (real API)
createDocument: builder.mutation({
  query: (payload) => ({
    url: '/documents',
    method: 'POST',
    body: payload,
  }),
}),
```

### Step 3: That's it!

All caching, invalidation, and token handling remain the same.

## Type Safety

All endpoints are fully typed:

```typescript
// TypeScript knows the return type
const { data } = useGetDocumentQuery('123');
// data is typed as: Document & { content: DocumentContent } | undefined

// TypeScript knows the mutation payload
const [updateDocument] = useUpdateDocumentMutation();
updateDocument({ 
  id: '123',
  title: 'New Title' 
  // TypeScript validates the payload
});
```

## Common Patterns

### Loading States

```typescript
const { data, isLoading, isFetching } = useGetDocumentsQuery();

if (isLoading) return <Spinner />;
if (isFetching) return <LoadingIndicator />; // Refetching
```

### Error Handling

```typescript
const { data, error, isError } = useGetDocumentsQuery();

if (isError) {
  return <Error message={error.message} />;
}
```

### Conditional Queries

```typescript
// Only fetch if documentId exists
const { data } = useGetDocumentQuery(documentId, {
  skip: !documentId,
});
```

### Polling

```typescript
// Refetch every 5 seconds
const { data } = useGetDocumentsQuery(undefined, {
  pollingInterval: 5000,
});
```

### Manual Refetch

```typescript
const { data, refetch } = useGetDocumentsQuery();

// Refetch on button click
<Button onClick={() => refetch()}>Refresh</Button>
```

## Testing

RTK Query is easy to test:

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useGetDocumentsQuery } from '@/store/api';

test('fetches documents', async () => {
  const { result } = renderHook(() => useGetDocumentsQuery());
  
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toBeDefined();
});
```

## Resources

- [RTK Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)
- [RTK Query Best Practices](https://redux-toolkit.js.org/rtk-query/usage/customizing-queries)
- [Cache Invalidation Guide](https://redux-toolkit.js.org/rtk-query/usage/automated-refetching)

