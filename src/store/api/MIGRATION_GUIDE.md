# Migration Guide: Switching from Mock to Real API

This guide explains how to switch from mock API calls to real backend API calls.

## Quick Switch

To switch to real API, simply update one line in `endpoints.ts`:

```typescript
// src/store/api/endpoints.ts
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.cowrite.com',
  isMock: false, // 👈 Change this to false
} as const;
```

That's it! All API calls will now use real HTTP requests instead of mock responses.

## How It Works

The API slices are designed to automatically switch between mock and real modes:

- **Mock Mode** (`isMock: true`): Uses `queryFn` for full control over responses
- **Real API Mode** (`isMock: false`): Uses `query` property for standard HTTP requests

## Endpoint Configuration

All endpoints are centralized in `endpoints.ts`. When your backend URLs differ, update them there:

```typescript
// src/store/api/endpoints.ts
export const ENDPOINTS = {
  auth: {
    signUp: '/auth/register',        // 👈 Update these
    signIn: '/auth/login',            // 👈 if your backend
    logout: '/auth/logout',           // 👈 uses different
    checkAuthStatus: '/auth/me',      // 👈 endpoints
  },
  // ...
};
```

## What Changes Automatically

✅ **Automatic token injection** - Tokens are still attached to all requests  
✅ **Error handling** - RTK Query handles errors automatically  
✅ **Caching** - Cache tags and invalidation work the same  
✅ **Type safety** - TypeScript types remain unchanged  

## What You May Need to Adjust

### 1. Response Format

If your backend returns a different response format, update the `transformResponse` functions in the API slices:

```typescript
// Example: If backend returns { data: { user, tokens } }
transformResponse: (response: any): AuthResponse => {
  return response.data; // Extract nested data
}
```

### 2. Error Format

If your backend uses a different error format, you may need to add error handling:

```typescript
// In baseApi.ts, you can add transformErrorResponse
transformErrorResponse: (response: any) => {
  // Transform backend error format to RTK Query format
  return { status: response.statusCode, data: response.message };
}
```

### 3. Request Headers

Additional headers can be added in `baseApi.ts`:

```typescript
prepareHeaders: (headers, { getState }) => {
  // Add custom headers here
  headers.set('X-Custom-Header', 'value');
  return headers;
}
```

## Testing

1. Set `isMock: false` in `endpoints.ts`
2. Set `NEXT_PUBLIC_API_URL` in your `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```
3. Test each endpoint to ensure responses match expected types
4. Update `transformResponse` functions if needed

## Rollback

If you need to switch back to mock mode:

```typescript
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.cowrite.com',
  isMock: true, // 👈 Change back to true
} as const;
```

No other changes needed!

