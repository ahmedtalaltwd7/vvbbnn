// Database wrapper that exports IndexedDB functions for server-side API compatibility
import { 
  insertFormData, 
  getAllSubmissions, 
  updateSubmission, 
  deleteSubmission, 
  getSubmissionById,
  initDB,
  isIndexedDBSupported
} from './indexeddb.js';

// Re-export all the IndexedDB functions
export {
  insertFormData,
  getAllSubmissions,
  updateSubmission,
  deleteSubmission,
  getSubmissionById,
  initDB,
  isIndexedDBSupported
};
