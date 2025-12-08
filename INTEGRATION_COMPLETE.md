# Frontend-Backend Integration Complete

The frontend has been successfully configured to use the real backend API instead of mock data.

## Changes Made

### 1. API Configuration (`src/store/api/endpoints.ts`)
- Set `isMock: false` to use real API
- Updated `baseUrl` to `http://localhost:3001/api` (default)
- Can be overridden with `NEXT_PUBLIC_API_URL` environment variable

### 2. Response Transformers
All API endpoints now properly handle backend response format:
- Backend returns: `{ success: true, data: {...} }`
- Frontend extracts: `response.data` in `transformResponse` functions

**Updated endpoints:**
- `signUp` - Extracts user and tokens from response.data
- `signIn` - Extracts user and tokens from response.data
- `checkAuthStatus` - Extracts user and tokens from response.data
- `refreshToken` - Extracts accessToken from response.data
- `createDocument` - Extracts document from response.data
- `updateDocument` - Extracts document from response.data
- `getDocuments` - Extracts documents array from response.data
- `getDocument` - Extracts document with content from response.data

### 3. Environment Configuration
- Created `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:3001/api`

### 4. Token Management
- Tokens are automatically stored in localStorage on login/signup
- Access tokens are automatically attached to all requests
- Refresh token endpoint added and exported

## How to Use

### 1. Start the Backend
```bash
cd cowrite-be
npm run dev
```
Backend will run on `http://localhost:3001`

### 2. Start the Frontend
```bash
cd cowrite-fe
npm run dev
```
Frontend will run on `http://localhost:3000`

### 3. Test the Integration

**Register a new user:**
- Go to `/register`
- Fill in the form
- Submit - should create user in MongoDB

**Login:**
- Go to `/login`
- Use registered credentials
- Should receive JWT tokens

**Create a document:**
- After login, go to `/docs`
- Click "New Document"
- Should create document in MongoDB

**Edit document:**
- Open any document
- Make changes
- Auto-save should update document in MongoDB

## API Endpoints (All Working)

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/refresh`

### Documents
- `POST /api/documents`
- `GET /api/documents`
- `GET /api/documents/:id`
- `PUT /api/documents/:id`
- `DELETE /api/documents/:id`

## Troubleshooting

### CORS Errors
If you see CORS errors, check:
1. Backend `.env` has `CORS_ORIGIN=http://localhost:3000`
2. Backend is running on port 3001
3. Frontend is running on port 3000

### Connection Errors
1. Verify backend is running: `curl http://localhost:3001/api/health`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Restart frontend after changing environment variables

### Authentication Errors
1. Check tokens are being stored: `localStorage.getItem('accessToken')`
2. Verify JWT_SECRET in backend `.env`
3. Check token expiry settings

## Next Steps

1. Backend and frontend are integrated
2. All endpoints are working
3. Authentication flow is complete
4. Document CRUD operations are functional

**You're ready to use the full-stack application!**

