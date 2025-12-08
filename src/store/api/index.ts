/**
 * API Exports
 * 
 * Central export point for all RTK Query APIs
 * This makes imports cleaner: import { authApi, documentsApi } from '@/store/api'
 */

// Export base API and endpoints configuration
export { baseApi } from './baseApi';
export { ENDPOINTS, API_CONFIG, buildUrl } from './endpoints';

// Export API slices
export { authApi } from './authApi';
export { documentsApi } from './documentsApi';

// Export hooks
export {
  useSignUpMutation,
  useSignInMutation,
  useLogoutMutation,
  useCheckAuthStatusQuery,
  useRefreshTokenMutation,
} from './authApi';

export {
  useCreateDocumentMutation,
  useUpdateDocumentMutation,
  useGetDocumentsQuery,
  useGetDocumentQuery,
  useShareDocumentMutation,
  useDeleteDocumentMutation,
  useGetTrashDocumentsQuery,
  useRestoreDocumentMutation,
  usePermanentlyDeleteDocumentMutation,
} from './documentsApi';

