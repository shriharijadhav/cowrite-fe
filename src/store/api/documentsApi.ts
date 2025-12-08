/**
 * Documents API Slice
 * 
 * RTK Query endpoints for documents:
 * - Create document
 * - Save/update document
 * - Get list of documents
 * - Get single document
 * 
 * All endpoints use centralized endpoint definitions from endpoints.ts
 */

import { baseApi } from './baseApi';
import { ENDPOINTS, API_CONFIG } from './endpoints';
import type { DocumentContent } from '@/types/editor.types';
import type { Document } from '@/types/docs.types';

/**
 * Extended Document type with content for storage
 */
interface DocumentWithContent extends Document {
  content?: DocumentContent;
}

/**
 * Mock data storage - stores documents with content
 */
const mockDocumentsStorage: Map<string, DocumentWithContent> = new Map();

/**
 * Mock data generators
 */
const generateMockDocument = (
  id: string,
  title: string,
  content: DocumentContent,
  overrides?: Partial<Document>
): DocumentWithContent => ({
  id,
  title,
  updatedAt: new Date().toISOString(),
  author: 'You',
  category: 'Document',
  content,
  ...overrides,
});

// Initialize with some mock documents
const initialMockDocuments: DocumentWithContent[] = [
  generateMockDocument(
    '1',
    'Getting Started Guide',
    { type: 'doc', content: [] },
    { updatedAt: '2 hours ago', category: 'Guide' }
  ),
  generateMockDocument(
    '2',
    'Project Notes',
    { type: 'doc', content: [] },
    { updatedAt: '1 day ago', category: 'Notes' }
  ),
  generateMockDocument(
    '3',
    'Meeting Minutes',
    { type: 'doc', content: [] },
    { updatedAt: '3 days ago', category: 'Meeting' }
  ),
];

// Initialize storage with mock documents
initialMockDocuments.forEach(doc => {
  mockDocumentsStorage.set(doc.id, doc);
});

export const documentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Create a new document
     * POST /documents
     */
    createDocument: builder.mutation<
      Document,
      { title: string; content?: DocumentContent }
    >({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (payload, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.documents.create;
              
              // Enhanced logging
              console.group(`📄 [RTK Query] Create Document Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('📝 Title:', payload.title || 'Untitled Document');
              console.log('📄 Content:', payload.content);
              console.log('📦 Full Payload:', payload);
              console.groupEnd();

              // Simulate network delay
              await new Promise(resolve => setTimeout(resolve, 300));

              // Generate new document ID
              const documentId = `doc-${Date.now()}`;

              // Create mock document
              const newDocument = generateMockDocument(
                documentId,
                payload.title || 'Untitled Document',
                payload.content || { type: 'doc', content: [] }
              );

              // Store in mock storage
              mockDocumentsStorage.set(documentId, newDocument);

              console.group('✅ [RTK Query] Create Document Response');
              console.log('🆔 Document ID:', newDocument.id);
              console.log('📝 Title:', newDocument.title);
              console.log('📦 Full Document:', newDocument);
              console.groupEnd();

              return { data: newDocument };
            },
          }
        : {
            // Real API mode: Use query property
            query: (payload) => ({
              url: ENDPOINTS.documents.create,
              method: 'POST',
              body: payload,
            }),
            transformResponse: (response: any): Document => {
              // Backend returns { success: true, data: { id, title, updatedAt, author, category } }
              return response.data || response;
            },
          }),
      invalidatesTags: ['Documents'], // Invalidate list cache
    }),

    /**
     * Save/Update a document
     * PUT /documents/:id
     */
    updateDocument: builder.mutation<
      Document,
      { id: string; title?: string; content?: DocumentContent }
    >({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (payload, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.documents.update(payload.id);
              
              // Enhanced logging
              console.group(`💾 [RTK Query] Update Document Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('🆔 Document ID:', payload.id);
              console.log('📝 Title:', payload.title || '(unchanged)');
              console.log('📄 Content:', payload.content ? 'Updated' : '(unchanged)');
              console.log('📦 Full Payload:', {
                ...payload,
                content: payload.content ? '[Content Object]' : undefined,
              });
              console.groupEnd();

              // Simulate network delay
              await new Promise(resolve => setTimeout(resolve, 300));

              // Find document in mock storage
              const existingDocument = mockDocumentsStorage.get(payload.id);

              if (!existingDocument) {
                console.error('❌ [RTK Query] Document not found:', payload.id);
                return {
                  error: {
                    status: 404,
                    data: { message: 'Document not found' },
                  },
                };
              }

              // Update document
              const updatedDocument: DocumentWithContent = {
                ...existingDocument,
                ...(payload.title && { title: payload.title }),
                ...(payload.content && { content: payload.content }),
                updatedAt: new Date().toISOString(),
              };

              // Update in storage
              mockDocumentsStorage.set(payload.id, updatedDocument);

              console.group('✅ [RTK Query] Update Document Response');
              console.log('🆔 Document ID:', updatedDocument.id);
              console.log('📝 Title:', updatedDocument.title);
              console.log('🕒 Updated At:', updatedDocument.updatedAt);
              console.log('📦 Full Document:', updatedDocument);
              console.groupEnd();

              return { data: updatedDocument };
            },
          }
        : {
            // Real API mode: Use query property
            query: (payload) => ({
              url: ENDPOINTS.documents.update(payload.id),
              method: 'PUT',
              body: {
                title: payload.title,
                content: payload.content,
              },
            }),
          }),
      invalidatesTags: (result, error, arg) => [
        'Documents', // Invalidate list
        { type: 'Document', id: arg.id }, // Invalidate specific document
      ],
    }),

    /**
     * Get list of documents
     * GET /documents
     */
    getDocuments: builder.query<Document[], void>({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (_args, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.documents.list;
              
              console.group(`📚 [RTK Query] Get Documents Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('🔍 Fetching all documents...');
              console.groupEnd();

              // Simulate network delay
              await new Promise(resolve => setTimeout(resolve, 200));

              // Return all documents from storage (without content for list view)
              const response: Document[] = Array.from(mockDocumentsStorage.values()).map(({ content, ...doc }) => doc);

              console.group('✅ [RTK Query] Get Documents Response');
              console.log('📊 Total Documents:', response.length);
              console.log('📦 Documents:', response);
              console.groupEnd();

              return { data: response };
            },
          }
        : {
            // Real API mode: Use query property
            query: () => ({
              url: ENDPOINTS.documents.list,
              method: 'GET',
            }),
            transformResponse: (response: any): Document[] => {
              // Backend returns { success: true, data: [documents] }
              return response.data || response;
            },
          }),
      providesTags: ['Documents'],
    }),

    /**
     * Get single document by ID
     * GET /documents/:id
     */
    getDocument: builder.query<Document & { content: DocumentContent }, string>({
      ...(API_CONFIG.isMock
        ? {
            // Mock mode: Use queryFn for full control
            queryFn: async (documentId, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.documents.getById(documentId);
              
              console.group(`📄 [RTK Query] Get Document Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('🆔 Document ID:', documentId);
              console.groupEnd();

              // Simulate network delay
              await new Promise(resolve => setTimeout(resolve, 200));

              // Find document in mock storage
              const document = mockDocumentsStorage.get(documentId);

              if (!document) {
                console.error('❌ [RTK Query] Document not found:', documentId);
                return {
                  error: {
                    status: 404,
                    data: { message: 'Document not found' },
                  },
                };
              }

              // Return document with content
              const response: Document & { content: DocumentContent } = {
                ...document,
                content: document.content || { type: 'doc', content: [] },
              };

              console.group('✅ [RTK Query] Get Document Response');
              console.log('📝 Title:', response.title);
              console.log('📄 Content:', response.content);
              console.log('📦 Full Document:', response);
              console.groupEnd();

              return { data: response };
            },
          }
        : {
            // Real API mode: Use query property
            query: (documentId) => ({
              url: ENDPOINTS.documents.getById(documentId),
              method: 'GET',
            }),
            transformResponse: (response: any): Document & { content: DocumentContent } => {
              // Backend returns { success: true, data: { id, title, content, updatedAt, author, category } }
              return response.data || response;
            },
          }),
      providesTags: (result, error, id) => [{ type: 'Document', id }],
    }),

    /**
     * Share a document with another user
     * POST /documents/:id/share
     */
    shareDocument: builder.mutation<
      Document,
      { id: string; email: string; role?: 'viewer' | 'editor'; expiresAt?: string }
    >({
      ...(API_CONFIG.isMock
        ? {
            queryFn: async (payload, _api, _extraOptions, baseQuery) => {
              const endpoint = ENDPOINTS.documents.share(payload.id);
              
              console.group(`🔗 [RTK Query] Share Document Request - MOCK API`);
              console.log('🔗 Endpoint:', endpoint);
              console.log('🆔 Document ID:', payload.id);
              console.log('📧 Email:', payload.email);
              console.log('👤 Role:', payload.role || 'viewer');
              console.groupEnd();

              // Simulate network delay
              await new Promise(resolve => setTimeout(resolve, 300));

              // Find document in mock storage
              const document = mockDocumentsStorage.get(payload.id);
              if (!document) {
                return {
                  error: {
                    status: 404,
                    data: { message: 'Document not found' },
                  },
                };
              }

              // Mock: Just return the document (in real API, this would add the user to permissions)
              console.group('✅ [RTK Query] Share Document Response');
              console.log('📝 Document shared successfully');
              console.groupEnd();

              return { data: document };
            },
          }
        : {
            query: (payload) => ({
              url: ENDPOINTS.documents.share(payload.id),
              method: 'POST',
              body: {
                email: payload.email,
                role: payload.role || 'viewer',
                ...(payload.expiresAt && { expiresAt: payload.expiresAt }),
              },
            }),
            transformResponse: (response: any): Document => {
              return response.data || response;
            },
          }),
      invalidatesTags: (result, error, arg) => [
        'Documents',
        { type: 'Document', id: arg.id },
      ],
    }),

    deleteDocument: builder.mutation<
      { success: boolean },
      { id: string }
    >({
      query: ({ id }) => ({
        url: ENDPOINTS.documents.delete(id),
        method: 'DELETE',
      }),
      transformResponse: (response: any): { success: boolean } => {
        return response.data || { success: true };
      },
      invalidatesTags: (result, error, arg) => [
        'Documents',
        'Trash',
        { type: 'Document', id: arg.id },
      ],
    }),

    getTrashDocuments: builder.query<Document[], void>({
      query: () => ({
        url: ENDPOINTS.documents.trash,
        method: 'GET',
      }),
      transformResponse: (response: any): Document[] => {
        return response.data || [];
      },
      providesTags: ['Trash'],
    }),

    restoreDocument: builder.mutation<
      Document,
      { id: string }
    >({
      query: ({ id }) => ({
        url: ENDPOINTS.documents.restore(id),
        method: 'POST',
      }),
      transformResponse: (response: any): Document => {
        return response.data || response;
      },
      invalidatesTags: (result, error, arg) => [
        'Documents',
        'Trash',
        { type: 'Document', id: arg.id },
      ],
    }),

    permanentlyDeleteDocument: builder.mutation<
      { success: boolean },
      { id: string }
    >({
      query: ({ id }) => ({
        url: ENDPOINTS.documents.permanentDelete(id),
        method: 'DELETE',
      }),
      transformResponse: (response: any): { success: boolean } => {
        return response.data || { success: true };
      },
      invalidatesTags: (result, error, arg) => [
        'Trash',
        { type: 'Document', id: arg.id },
      ],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useCreateDocumentMutation,
  useUpdateDocumentMutation,
  useGetDocumentsQuery,
  useGetDocumentQuery,
  useShareDocumentMutation,
  useDeleteDocumentMutation,
  useGetTrashDocumentsQuery,
  useRestoreDocumentMutation,
  usePermanentlyDeleteDocumentMutation,
} = documentsApi;

