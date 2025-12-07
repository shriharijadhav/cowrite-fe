# RTK Query Quick Start

Quick reference for using RTK Query in CoWrite-FE.

## Import Hooks

```typescript
import {
  // Auth
  useSignUpMutation,
  useSignInMutation,
  useLogoutMutation,
  useCheckAuthStatusQuery,
  
  // Documents
  useGetDocumentsQuery,
  useGetDocumentQuery,
  useCreateDocumentMutation,
  useUpdateDocumentMutation,
} from '@/store/api';
```

## Authentication Examples

### Sign Up

```typescript
const [signUp, { isLoading, error }] = useSignUpMutation();

const handleSignUp = async (data) => {
  try {
    const result = await signUp({
      name: data.name,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    }).unwrap();
    
    // Success - user is logged in, tokens stored automatically
    router.push('/docs');
  } catch (error) {
    // Handle error
    console.error('Sign up failed:', error);
  }
};
```

### Sign In

```typescript
const [signIn, { isLoading }] = useSignInMutation();

const handleSignIn = async (credentials) => {
  try {
    const result = await signIn(credentials).unwrap();
    // Success - tokens stored automatically
    router.push('/docs');
  } catch (error) {
    // Handle error
  }
};
```

### Check Auth Status

```typescript
const { data, isLoading } = useCheckAuthStatusQuery();

if (isLoading) return <Spinner />;
if (data) {
  // User is authenticated
  console.log('User:', data.user);
}
```

### Logout

```typescript
const [logout] = useLogoutMutation();

const handleLogout = async () => {
  await logout().unwrap();
  // Tokens cleared automatically
  router.push('/');
};
```

## Documents Examples

### Get Documents List

```typescript
const { data: documents, isLoading, error, refetch } = useGetDocumentsQuery();

if (isLoading) return <Spinner />;
if (error) return <Error />;

return (
  <div>
    {documents?.map(doc => (
      <DocumentCard key={doc.id} document={doc} />
    ))}
    <Button onClick={() => refetch()}>Refresh</Button>
  </div>
);
```

### Get Single Document

```typescript
const { data: document, isLoading } = useGetDocumentQuery(documentId, {
  skip: !documentId, // Don't fetch if no ID
});

if (isLoading) return <Spinner />;
if (!document) return <NotFound />;

// document.content contains the TipTap JSON
editor?.commands.setContent(document.content);
```

### Create Document

```typescript
const [createDocument, { isLoading }] = useCreateDocumentMutation();

const handleCreate = async () => {
  try {
    const newDoc = await createDocument({
      title: 'New Document',
      content: editor.getJSON(),
    }).unwrap();
    
    // Navigate to new document
    router.push(`/${newDoc.id}`);
  } catch (error) {
    // Handle error
  }
};
```

### Update Document

```typescript
const [updateDocument, { isLoading }] = useUpdateDocumentMutation();

const handleSave = async () => {
  try {
    await updateDocument({
      id: documentId,
      title: currentTitle,
      content: editor.getJSON(),
    }).unwrap();
    
    // Success - cache automatically updated
    showToast('Document saved');
  } catch (error) {
    // Handle error
  }
};
```

## Auto-save Pattern

```typescript
import { useAutoSave } from '@/hooks/useAutoSave';
import { useUpdateDocumentMutation } from '@/store/api';

const [updateDocument] = useUpdateDocumentMutation();

const { save } = useAutoSave({
  onSave: async (content, title) => {
    await updateDocument({
      id: documentId,
      title,
      content,
    }).unwrap();
  },
  debounceMs: 2000,
});

// Call save when content changes
save(content, title);
```

## Loading States

```typescript
const { data, isLoading, isFetching, isError, error } = useGetDocumentsQuery();

// isLoading: true on first load
// isFetching: true on any fetch (including refetch)
// isError: true if request failed
// error: error object if failed
```

## Error Handling

```typescript
const { data, error, isError } = useGetDocumentsQuery();

if (isError) {
  // TypeScript knows error type
  const message = 'data' in error 
    ? error.data.message 
    : 'An error occurred';
  return <Error message={message} />;
}
```

## Cache Invalidation

RTK Query automatically invalidates cache on mutations:

```typescript
// After creating a document, the list is automatically refetched
const [createDocument] = useCreateDocumentMutation();
await createDocument({ title: 'New' }).unwrap();
// useGetDocumentsQuery() will automatically refetch
```

## Manual Cache Updates

```typescript
import { documentsApi } from '@/store/api';
import { useAppDispatch } from '@/store/hooks';

const dispatch = useAppDispatch();

// Update cache manually
dispatch(
  documentsApi.util.updateQueryData('getDocuments', undefined, (draft) => {
    draft.push(newDocument);
  })
);
```

