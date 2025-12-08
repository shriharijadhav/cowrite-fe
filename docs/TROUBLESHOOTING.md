# Troubleshooting Guide

This document covers common issues and their solutions that have been encountered during frontend development.

## Error Handling Fixes

### Issue: Empty Error Objects in Console

**Problem**: `console.error('Login error:', error)` was showing `{}` instead of helpful error messages.

**Root Cause**: Error object structure wasn't being accessed correctly from RTK Query.

**Solution**: Enhanced error extraction in login/register pages and baseQuery.

**Changes Made**:

1. **Login Page** (`src/app/(auth)/login/page.tsx`)
   - Enhanced error extraction from RTK Query error structure
   - Handles multiple error formats: `error.data.message`, `error.message`, etc.
   - Sets error message immediately in catch block for better UX

2. **Register Page** (`src/app/(auth)/register/page.tsx`)
   - Same error handling improvements as login page

3. **Base API** (`src/store/api/baseApi.ts`)
   - Error transformation to ensure consistent error format
   - Extracts `message` from backend response: `{ success: false, message: "..." }`
   - Makes error message accessible at `error.data.message`

**Error Response Format**:

RTK Query wraps backend response as:
```javascript
{
  status: 401,
  data: {
    success: false,
    message: "Invalid email or password"
  }
}
```

**Frontend extracts**:
```javascript
error.data.message // "Invalid email or password"
```

**User Experience**:

**Before**:
- Empty error object in console
- Generic "Sign in failed" message
- No helpful feedback

**After**:
- Clear error message: "Invalid email or password"
- Proper error logging
- Better user feedback

---

## Login 401 Error Fix

### Problem

Login endpoint was returning 401 errors because the frontend was sending tokens with login requests. The `baseQuery` was attaching Authorization headers to ALL requests, including public routes like `/auth/login`.

### Solution

#### Frontend Fix (`src/store/api/baseApi.ts`)

**Created smart baseQuery that excludes public routes from token attachment**:
- Public routes (login, register, refresh) no longer receive Authorization headers
- Only protected routes get tokens attached
- Prevents sending invalid tokens with login requests

**Public routes excluded**:
- `/auth/register`
- `/auth/login`
- `/auth/refresh`
- `/health`

**Key Changes**:
1. `baseQueryWithAuth` now checks URL before attaching tokens
2. Only protected routes receive Authorization headers

**Why This Works**:
- **Before**: Frontend sent token with login → Backend tried to validate → 401 error
- **After**: Frontend skips token for login → Backend processes login normally → Success

The login endpoint never required authentication, but the frontend was sending tokens anyway. Now it only sends tokens for routes that actually need them.

---

## Register Validation Fix

### Issue

When registering a new user, the backend was returning a 400 error because `confirmPassword` was missing.

### Root Cause

The frontend RTK Query mutation was **stripping out `confirmPassword`** before sending the request to the backend. However, the backend validation schema **requires `confirmPassword`** to validate that passwords match.

### Solution

#### Frontend Fix (`src/store/api/authApi.ts`)

**Changed**: Send the full payload including `confirmPassword` to the backend:

```typescript
// AFTER: Send full payload including confirmPassword
query: (credentials) => {
  // Send full payload including confirmPassword for backend validation
  // Backend will validate and then strip confirmPassword in the service
  return {
    url: ENDPOINTS.auth.signUp,
    method: 'POST',
    body: credentials, // Include confirmPassword for validation
  };
}
```

### Flow

1. **Frontend** sends: `{ firstName, lastName, email, password, confirmPassword }`
2. **Backend Validation** checks:
   - All fields are present
   - `confirmPassword` matches `password`
3. **Backend Service** uses only: `{ firstName, lastName, email, password }`
4. **User created** successfully

### Summary

- Frontend now sends `confirmPassword` to backend
- Backend validates `confirmPassword` matches `password`
- Backend service ignores `confirmPassword` (only uses firstName, lastName, email, password)
- Proper error messages for validation failures

The registration flow now works correctly!

---

## Duplicate Document Creation Fix

### Issue: Double API Calls Creating 2 Documents

**Problem**: Clicking "New Document" button created 2 documents.

**Root Cause**:
- `useEffect` dependency array included `createDocument` mutation
- React 18 StrictMode in development runs effects twice
- Mutation function reference changes, causing re-runs

**Solution**:

#### File: `src/app/docs/new/page.tsx`

**1. Prevent Double Execution**:
```typescript
const hasCreatedRef = useRef(false); // Prevent double execution

useEffect(() => {
  // Prevent double execution (React StrictMode in development)
  if (hasCreatedRef.current) {
    return;
  }

  const createNewDocument = async () => {
    hasCreatedRef.current = true; // Mark as started
    // ... create document
  };

  createNewDocument();
}, []); // Empty deps - only run once on mount
```

**2. Better Error Handling**:
```typescript
const [createDocument, { isLoading, error: createError }] = useCreateDocumentMutation();

// Show error in UI instead of auto-redirect
{createError ? (
  <Alert severity="error">
    Failed to create document
    {/* Show error message */}
  </Alert>
) : (
  <CircularProgress />
)}
```

**3. Response Validation**:
```typescript
// Verify we got a valid document ID
if (!newDoc?.id) {
  throw new Error('Invalid document response: missing ID');
}
```

### How It Works Now

**Before (Broken)**:
1. User clicks "New Document"
2. `useEffect` runs → creates document #1
3. `useEffect` runs again (StrictMode) → creates document #2
4. Error occurs → redirects immediately
5. User sees "Something went wrong!"

**After (Fixed)**:
1. User clicks "New Document"
2. `useEffect` runs → checks `hasCreatedRef.current` (false)
3. Sets `hasCreatedRef.current = true`
4. Creates document #1
5. `useEffect` runs again (StrictMode) → checks `hasCreatedRef.current` (true) → returns early
6. Redirects to new document
7. If error → shows error Alert in UI

### Testing

**Test Document Creation**:
1. Click "New Document" button
2. **Expected**: Only 1 API call, 1 document created
3. **Expected**: Redirects to new document editor
4. **Expected**: No "Something went wrong!" error

**Test Error Handling**:
1. Simulate API error (disable backend)
2. **Expected**: Shows error Alert with message
3. **Expected**: "Go back to Documents" link works
4. **Expected**: Can retry by navigating to `/docs/new` again

### Summary

- Fixed double execution with `useRef` guard
- Removed unstable dependency from `useEffect`
- Better error handling with UI feedback
- Response validation before redirect
- User-friendly error messages

The document creation now works correctly with no duplicates!

---

## Document 404 Error Handling

### Issue

When a document is deleted from the database, the backend correctly returns a 404 error, but the frontend UI continued to show the document (from cache or stale state). This created a poor user experience where users could see a document that no longer exists.

### Solution

Implemented proper error handling following UX best practices:

#### 1. Error Detection

- Added `error` and `isError` from RTK Query's `useGetDocumentQuery`
- Check for 404 status code specifically
- Only show error UI for non-new documents (skip temporary IDs)

#### 2. User-Friendly Error UI

Following best practices:
- **Clear and friendly error message**: "Document Not Found"
- **Maintains consistent branding**: Uses Header and Sidebar, same theme
- **Helpful navigation options**: "Go to Documents" and "Go Home" buttons
- **Engaging visuals**: Large icon in a circular background
- **Informative alert**: Explains what happened
- **Mobile responsive**: Works on all screen sizes

#### 3. Implementation Details

**Error State Detection**:
```typescript
const { 
  data: document, 
  isLoading: isLoadingDocument,
  error: documentError,
  isError: isDocumentError,
} = useGetDocumentQuery(documentId, {
  skip: isNewDocument,
});

// Check for 404
if (isDocumentError && !isNewDocument) {
  const is404 = 'status' in documentError && documentError.status === 404;
  if (is404) {
    // Show error UI
  }
}
```

**Error UI Features**:
- Large document icon in error-colored circle
- Clear heading: "Document Not Found"
- Helpful description explaining what happened
- Info alert with additional context
- Two action buttons:
  - "Go to Documents" (primary) - navigates to `/docs`
  - "Go Home" (outlined) - navigates to `/`

### User Experience Flow

**Before**:
- Document deleted from DB
- Backend returns 404
- Frontend shows stale/cached document
- User confused, can't edit, no feedback

**After**:
- Document deleted from DB
- Backend returns 404
- Frontend detects 404 error
- Shows clear error message
- Provides navigation options
- User can easily return to documents or home

### Testing

**Test Scenario**:
1. Create a document
2. Delete it from the database (or via API)
3. Navigate to the document URL
4. **Expected**: See "Document Not Found" error page with navigation options

### Code Changes

**File**: `src/app/(docs)/[id]/page.tsx`

**Added**:
- Import `useRouter` from `next/navigation`
- Import `Alert`, `Button` from MUI
- Import `DescriptionIcon`, `HomeIcon` from MUI icons
- Extract `error` and `isError` from `useGetDocumentQuery`
- Error handling logic before main return
- Complete error UI component

**Key Features**:
- Checks for 404 status specifically
- Only shows for non-new documents
- Maintains layout structure (Header + Sidebar)
- Responsive design
- Clear call-to-action buttons

### Summary

- Proper 404 error detection
- User-friendly error UI
- Clear navigation options
- Maintains app context (Header/Sidebar)
- Mobile responsive
- Follows UX best practices
- Consistent with app design

The document editor now gracefully handles deleted documents with a professional, user-friendly error experience!

