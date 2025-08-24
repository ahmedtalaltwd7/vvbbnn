<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { getAllSubmissions, updateSubmission as updateSubmissionDB, deleteSubmission as deleteSubmissionDB, isIndexedDBSupported } from '$lib/indexeddb.js';

  let submissions = [];
  let loading = true;
  let error = '';
  let editingId = null;
  let editData = {};
  let showDeleteConfirm = null;
  let userRole = 'viewer'; // Default to viewer role

  onMount(async () => {
    // Check if user is logged in and get user role
    if (browser) {
      const sessionData = localStorage.getItem('session');
      if (!sessionData) {
        goto('/');
        return;
      }
      
      try {
        const session = JSON.parse(sessionData);
        userRole = session.role || 'viewer';
      } catch (e) {
        // If session data is invalid, treat as viewer
        userRole = 'viewer';
      }

      // Check if IndexedDB is supported
      if (!isIndexedDBSupported()) {
        error = 'Your browser does not support IndexedDB. Please use a modern browser.';
        loading = false;
        return;
      }
    }

    await fetchSubmissions();
  });

  async function fetchSubmissions() {
    try {
      loading = true;
      error = '';
      submissions = await getAllSubmissions();
    } catch (err) {
      console.error('Error fetching submissions:', err);
      error = 'Failed to fetch data from IndexedDB';
    } finally {
      loading = false;
    }
  }

  async function updateSubmission(id) {
    try {
      const result = await updateSubmissionDB(id, editData);

      if (result.changes > 0) {
        await fetchSubmissions();
        editingId = null;
        editData = {};
      } else {
        error = 'Record not found';
      }
    } catch (err) {
      console.error('Update error:', err);
      error = 'Failed to update record';
    }
  }

  async function deleteSubmission(id) {
    try {
      const result = await deleteSubmissionDB(id);

      if (result.changes > 0) {
        await fetchSubmissions();
        showDeleteConfirm = null;
      } else {
        error = 'Record not found';
      }
    } catch (err) {
      console.error('Delete error:', err);
      error = 'Failed to delete record';
    }
  }

  function startEdit(submission) {
    editingId = submission.id;
    editData = {
      field1: submission.field1,
      field2: submission.field2,
      field3: submission.field3,
      field4: submission.field4,
      field5: submission.field5,
      field6: submission.field6,
      field7: submission.field7,
      field8: submission.field8,
    };
  }

  function cancelEdit() {
    editingId = null;
    editData = {};
  }

  function logout() {
    if (browser) {
      localStorage.removeItem('session');
    }
    goto('/');
  }

  function goToForm() {
    goto('/form');
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
  }

  // Check if current user can edit/delete
  $: canEdit = userRole === 'admin';

  // Calculate sums for field 3 and field 4
  $: field3Sum = submissions.reduce((sum, submission) => {
    const value = parseFloat(submission.field3) || 0;
    return sum + value;
  }, 0);

  $: field4Sum = submissions.reduce((sum, submission) => {
    const value = parseFloat(submission.field4) || 0;
    return sum + value;
  }, 0);

  // Calculate difference between field3 and field4
  $: diff = field3Sum - field4Sum;
</script>

<div class="container">
  <div class="header">
    <h1> جميع السجلات</h1>
    <div class="header-buttons">
      {#if canEdit}
        <button type="button" on:click={goToForm} class="btn btn-success">
  أضافة سجل جديد        </button>

      {/if}
      <button type="button" on:click={logout} class="btn btn-secondary">
         تسجيل الخروج
      </button>
    </div>
  </div>

  {#if loading}
    <div class="loading">Loading data...</div>
  {:else if error}
    <div class="error">{error}</div>
    <button on:click={fetchSubmissions} class="btn" style="margin-top: 1rem;">Retry</button>
  {:else if submissions.length === 0}
    <div class="no-data">
      <p>No records found in the database.</p>
      {#if canEdit}
        <button on:click={goToForm} class="btn btn-primary"> أضافة سجل جديد </button>
      {/if}
    </div>
  {:else}
    <div class="stats">
      <p><strong> إجمالي السجلات = </strong> {submissions.length}</p>
      <p><strong>اجمالي المبلغ المطلوب = </strong> {field3Sum.toFixed(2)}</p>
      <p><strong>اجمالي المبلغ المدفوع = </strong> {field4Sum.toFixed(2)}</p>  
      <p><strong> المبلغ المتبقي = </strong> {diff.toFixed(2)}</p>

      {#if !canEdit}
        <p><em>تستطيع تصفح السجلات بدون حذف أو تعديل</em></p>
      {/if}
    </div>

    <!-- Desktop Table View -->
    <div class="table-container desktop-only">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>اسم العميل</th> 
            <th>الشخص المفوض</th>
            <th>المبلغ المطلوب</th>
            <th>المبلغ المدفوع</th>
            <th>رقم السند</th>
            <th>سعر الصرف</th>
            <th>0</th>
            <th>0</th>
            <th>تاريخ الإنشاء</th>
            {#if canEdit}
              <th>الإجراءات</th>
            {/if}
          </tr>
        </thead>
        <tbody>
          {#each submissions as submission}
            <tr>
              <td>{submission.id}</td>
              {#if canEdit && editingId === submission.id}
                <td><input bind:value={editData.field1} class="edit-input" /></td>
                <td><input bind:value={editData.field2} class="edit-input" /></td>
                <td><input bind:value={editData.field3} class="edit-input" /></td>
                <td><input bind:value={editData.field4} class="edit-input" /></td>
                <td><input bind:value={editData.field5} class="edit-input" /></td>
                <td><input bind:value={editData.field6} class="edit-input" /></td>
                <td><input bind:value={editData.field7} class="edit-input" /></td>
                <td><input bind:value={editData.field8} class="edit-input" /></td>
                <td>{formatDate(submission.created_at)}</td>
                <td class="actions">
                  <button on:click={() => updateSubmission(submission.id)} class="btn btn-sm btn-success">Save</button>
                  <button on:click={cancelEdit} class="btn btn-sm btn-secondary">Cancel</button>
                </td>
              {:else}
                <td>{submission.field1}</td>
                <td>{submission.field2}</td>
                <td>{submission.field3}</td>
                <td>{submission.field4}</td>
                <td>{submission.field5}</td>
                <td>{submission.field6}</td>
                <td>{submission.field7}</td>
                <td>{submission.field8}</td>
                <td>{formatDate(submission.created_at)}</td>
                {#if canEdit}
                  <td class="actions">
                    <button on:click={() => startEdit(submission)} class="btn btn-sm btn-primary">Edit</button>
                    <button on:click={() => showDeleteConfirm = submission.id} class="btn btn-sm btn-danger">Delete</button>
                  </td>
                {/if}
              {/if}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <!-- Mobile Card View -->
    <div class="cards-container mobile-only">
      {#each submissions as submission}
        <div class="card">
          <div class="card-header">
            <h3>رقم السجل #{submission.id}</h3>
            {#if canEdit}
              <div class="card-actions">
                {#if editingId === submission.id}
                  <button on:click={() => updateSubmission(submission.id)} class="btn btn-sm btn-success">حفظ التغييرات</button>
                  <button on:click={cancelEdit} class="btn btn-sm btn-secondary">إلغاء التغييرات</button>
                {:else}
                  <button on:click={() => startEdit(submission)} class="btn btn-sm btn-primary"> تعديل</button>
                  <button on:click={() => showDeleteConfirm = submission.id} class="btn btn-sm btn-danger"> حذف</button>
                {/if}
              </div>
            {/if}
          </div>
          
          <div class="card-content">
            {#if canEdit && editingId === submission.id}
              <div class="field-group">
                <label for="edit-field1-{submission.id}">اسم العميل:</label>
                <input id="edit-field1-{submission.id}" bind:value={editData.field1} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field2-{submission.id}">الشخص المفوض:</label>
                <input id="edit-field2-{submission.id}" bind:value={editData.field2} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field3-{submission.id}">المبلغ المطلوب:</label>
                <input id="edit-field3-{submission.id}" bind:value={editData.field3} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field4-{submission.id}">المبلغ المدفوع:</label>
                <input id="edit-field4-{submission.id}" bind:value={editData.field4} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field5-{submission.id}">رقم السند:</label>
                <input id="edit-field5-{submission.id}" bind:value={editData.field5} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field6-{submission.id}">سعر الصرف:</label>
                <input id="edit-field6-{submission.id}" bind:value={editData.field6} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field7-{submission.id}">0:</label>
                <input id="edit-field7-{submission.id}" bind:value={editData.field7} class="edit-input" />
              </div>
              <div class="field-group">
                <label for="edit-field8-{submission.id}">0:</label>
                <input id="edit-field8-{submission.id}" bind:value={editData.field8} class="edit-input" />
              </div>
            {:else}
              <div class="field-group">
                <!-- svelte-ignore a11y-label-has-associated-control -->
                <label>اسم العميل:</label>
                <span>{submission.field1}</span>
              </div>
              <div class="field-group">
                        <!-- svelte-ignore a11y-label-has-associated-control -->
                <label>الشخص المفوض:</label>
                <span>{submission.field2}</span>
              </div>
              <div class="field-group">
                        <!-- svelte-ignore a11y-label-has-associated-control -->
                <label>المبلغ المطلوب:</label>
                <span>{submission.field3}</span>
              </div>
              <div class="field-group">
                        <!-- svelte-ignore a11y-label-has-associated-control -->
                <label>المبلغ المدفوع:</label>
                <span>{submission.field4}</span>
              </div>
              <div class="field-group">
                        <!-- svelte-ignore a11y-label-has-associated-control -->
                <label>رقم السند:</label>
                <span>{submission.field5}</span>
              </div>
              <div class="field-group">
                
                <label>سعر الصرف:</label>
                <span>{submission.field6}</span>
              </div>
              <div class="field-group">
                <label>0:</label>
                <span>{submission.field7}</span>
              </div>
              <div class="field-group">
                <label>0:</label>
                <span>{submission.field8}</span>
              </div>
            {/if}
            
            <div class="field-group">
              <span class="field-label">تاريخ الإنشاء:</span>
              <span>{formatDate(submission.created_at)}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>

    <div class="refresh-container">
      <button on:click={fetchSubmissions} class="btn btn-info">
         تحديث البيانات
      </button>
    </div>
  {/if}
</div>

<!-- Delete Confirmation Modal -->
{#if canEdit && showDeleteConfirm}
  <div class="modal-overlay" role="dialog" aria-modal="true" on:keydown={(e) => e.key === 'Escape' && (showDeleteConfirm = null)} tabindex="-1">
    <div class="modal">
      <h3>تأكيد الحذف</h3>
      <p>هل أنت متأكد من حذف السجل رقم #{showDeleteConfirm}? هذه الخطوة لا يمكن التراجع عنها.</p>
      <div class="modal-actions">
        <button on:click={() => deleteSubmission(showDeleteConfirm)} class="btn btn-danger">حذف</button>
        <button on:click={() => showDeleteConfirm = null} class="btn btn-secondary">إلغاء</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
    text-align: center;
  }

  .header h1 {
    margin: 0;
    font-size: 1.8rem;
    text-align: center;
  }

  .header-buttons {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    
  }

  .loading, .error, .no-data {
    text-align: center;
    padding: 2rem;
    font-size: 1.1rem;
  }

  .error {
    color: #dc3545;
    background-color: #f8d7da;
    border: 1px solid #f5c6cb;
    border-radius: 0.375rem;
  }

  .no-data {
    background-color: #f8f9fa;
    border: 1px solid #dee2e6;
    border-radius: 0.375rem;
  }

  .stats {
    background-color: #e9ecef;
    padding: 1rem;
    border-radius: 0.375rem;
    margin-bottom: 1.5rem;
  }

  /* Desktop Table Styles */
  .desktop-only {
    display: block;
  }

  .mobile-only {
    display: none;
  }

  .table-container {
    overflow-x: auto;
    border: 1px solid #dee2e6;
    border-radius: 0.375rem;
    background-color: white;
    text-align: center;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    text-align: center;
  }

  th, td {
    padding: 0.75rem;
    text-align: left;
    border-bottom: 1px solid #dee2e6;
    white-space: nowrap;
    text-align: center;
  }

  th {
    background-color: #f8f9fa;
    font-weight: 600;
    color: #495057;
    position: sticky;
    top: 0;
  }

  tbody tr:hover {
    background-color: #f8f9fa;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .actions {
    white-space: nowrap;
  }

  .actions button {
    margin-right: 0.25rem;
  }

  .edit-input {
    width: 100%;
    min-width: 80px;
    padding: 0.25rem;
    border: 1px solid #ced4da;
    border-radius: 0.25rem;
    font-size: 0.875rem;
  }

  /* Mobile Card Styles */
  .cards-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .card {
    background: white;
    border: 1px solid #dee2e6;
    border-radius: 0.5rem;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  .card-header {
    background-color: #f8f9fa;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: center;
  }

  .card-header h3 {
    margin: 0;
    font-size: 1.1rem;
    color: #495057;
  }

  .card-actions {
    display: flex;
    gap: 0.25rem;
    flex-wrap: wrap;
  }

  .card-content {
    padding: 1rem;
  }

  .field-group {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #f1f3f4;
  }

  .field-group:last-child {
    border-bottom: none;
  }

  .field-group label {
    font-weight: 600;
    color: #495057;
    min-width: 80px;
  }

  .field-group span {
    flex: 1;
    text-align: right;
    word-break: break-word;
  }

  .field-group input {
    flex: 1;
    margin-left: 0.5rem;
    padding: 0.25rem;
    border: 1px solid #ced4da;
    border-radius: 0.25rem;
  }

  .refresh-container {
    margin-top: 2rem;
    text-align: center;
  }

  /* Button Styles */
  .btn {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    cursor: pointer;
    font-size: 0.875rem;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-block;
  }

  .btn:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .btn:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
    transform: none;
  }

  .btn-sm {
    padding: 0.25rem 0.5rem;
    font-size: 0.75rem;
  }

  .btn-primary { background-color: #007bff; }
  .btn-success { background-color: #28a745; }
  .btn-danger { background-color: #dc3545; }
  .btn-secondary { background-color: #6c757d; }
  .btn-info { background-color: #17a2b8; }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal {
    background: white;
    padding: 2rem;
    border-radius: 0.5rem;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .modal h3 {
    margin-top: 0;
    color: #dc3545;
  }

  .modal-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
    margin-top: 1.5rem;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .container {
      padding: 0.5rem;
    }

    .header {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
    }

    .header-buttons {
      justify-content: center;
    }

    .desktop-only {
      display: none;
    }

    .mobile-only {
      display: block;
    }

    .stats {
      text-align: center;
    }

    .btn {
      font-size: 0.8rem;
      padding: 0.4rem 0.8rem;
    }

    .btn-sm {
      padding: 0.2rem 0.4rem;
      font-size: 0.7rem;
    }

    .modal {
      margin: 1rem;
      padding: 1.5rem;
    }

    .modal-actions {
      flex-direction: column;
    }

    .field-group {
      flex-direction: column;
      align-items: stretch;
      gap: 0.25rem;
    }

    .field-group label {
      min-width: auto;
    }

    .field-group span,
    .field-group input {
      text-align: left;
      margin-left: 0;
    }
  }

  @media (max-width: 480px) {
    .header h1 {
      font-size: 1.4rem;
    }

    .card-header {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
    }

    .card-actions {
      justify-content: center;
    }
  }
</style>
