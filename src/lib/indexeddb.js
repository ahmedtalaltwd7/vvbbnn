// IndexedDB utility functions for form submissions
const DB_NAME = 'FormSubmissionsDB';
const DB_VERSION = 1;
const STORE_NAME = 'form_submissions';

let db = null;

// Initialize IndexedDB
export const initDB = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(new Error('Failed to open IndexedDB'));
    };

    request.onsuccess = (event) => {
      db = event.target.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      
      // Create object store for form submissions
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { 
          keyPath: 'id', 
          autoIncrement: true 
        });
        
        // Create index for created_at for sorting
        store.createIndex('created_at', 'created_at', { unique: false });
      }
    };
  });
};

// Insert form data
export const insertFormData = async (data) => {
  await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    const formData = {
      ...data,
      created_at: new Date().toISOString()
    };
    
    const request = store.add(formData);
    
    request.onsuccess = (event) => {
      resolve({ 
        lastInsertRowid: event.target.result,
        success: true 
      });
    };
    
    request.onerror = () => {
      reject(new Error('Failed to insert form data'));
    };
  });
};

// Get all form submissions
export const getAllSubmissions = async () => {
  await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('created_at');
    
    // Get all records ordered by created_at (newest first)
    const request = index.openCursor(null, 'prev');
    const results = [];
    
    request.onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        results.push(cursor.value);
        cursor.continue();
      } else {
        resolve(results);
      }
    };
    
    request.onerror = () => {
      reject(new Error('Failed to get submissions'));
    };
  });
};

// Update form submission
export const updateSubmission = async (id, data) => {
  await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    // First get the existing record
    const getRequest = store.get(parseInt(id));
    
    getRequest.onsuccess = (event) => {
      const existingData = event.target.result;
      
      if (!existingData) {
        resolve({ changes: 0 });
        return;
      }
      
      // Update the record with new data
      const updatedData = {
        ...existingData,
        ...data,
        id: parseInt(id) // Ensure ID remains the same
      };
      
      const putRequest = store.put(updatedData);
      
      putRequest.onsuccess = () => {
        resolve({ changes: 1 });
      };
      
      putRequest.onerror = () => {
        reject(new Error('Failed to update submission'));
      };
    };
    
    getRequest.onerror = () => {
      reject(new Error('Failed to find submission'));
    };
  });
};

// Delete form submission
export const deleteSubmission = async (id) => {
  await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    // First check if record exists
    const getRequest = store.get(parseInt(id));
    
    getRequest.onsuccess = (event) => {
      const existingData = event.target.result;
      
      if (!existingData) {
        resolve({ changes: 0 });
        return;
      }
      
      // Delete the record
      const deleteRequest = store.delete(parseInt(id));
      
      deleteRequest.onsuccess = () => {
        resolve({ changes: 1 });
      };
      
      deleteRequest.onerror = () => {
        reject(new Error('Failed to delete submission'));
      };
    };
    
    getRequest.onerror = () => {
      reject(new Error('Failed to find submission'));
    };
  });
};

// Get single submission by ID
export const getSubmissionById = async (id) => {
  await initDB();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    
    const request = store.get(parseInt(id));
    
    request.onsuccess = (event) => {
      resolve(event.target.result || null);
    };
    
    request.onerror = () => {
      reject(new Error('Failed to get submission'));
    };
  });
};

// Check if IndexedDB is supported
export const isIndexedDBSupported = () => {
  return 'indexedDB' in window;
};
