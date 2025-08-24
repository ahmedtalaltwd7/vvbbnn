<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { insertFormData, isIndexedDBSupported } from '$lib/indexeddb.js';

  let formData = {
    field1: '',
    field2: '',
    field3: '',
    field4: '',
    field5: '',
    field6: '',
    field7: '',
    field8: ''
  };

  let loading = false;
  let message = '';
  let messageType = '';

  onMount(() => {
    // Check if user is logged in
    if (browser) {
      const session = localStorage.getItem('session');
      if (!session) {
        goto('/');
        return;
      }

      // Check if IndexedDB is supported
      if (!isIndexedDBSupported()) {
        message = 'Your browser does not support IndexedDB. Please use a modern browser.';
        messageType = 'error';
      }
    }
  });

  async function handleSubmit() {
    // Check if all fields are filled
    const emptyFields = Object.values(formData).some(value => !value.trim());
    if (emptyFields) {
      message = 'الرجاء إدخال جميع الحقول';
      messageType = 'error';
      return;
    }

    loading = true;
    message = '';

    try {
      const result = await insertFormData(formData);

      if (result.success) {
        message = 'تم إضافة البيانات بنجاح';
        messageType = 'success';
        // Reset form
        formData = {
          field1: '',
          field2: '',
          field3: '',
          field4: '',
          field5: '',
          field6: '',
          field7: '',
          field8: ''
        };
      } else {
        message = 'فشل حفظ البيانات';
        messageType = 'error';
      }
    } catch (err) {
      console.error('Database error:', err);
      message = 'فشل حفظ البيانات';
      messageType = 'error';
    } finally {
      loading = false;
    }
  }

  function logout() {
    if (browser) {
      localStorage.removeItem('session');
    }
    goto('/');
  }

  function goToData() {
    goto('/data');
  }
</script>

<div class="container">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
    <h1 style="margin: 0;">نمودج أضافة سجل جديد</h1>
    <div style="display: flex; gap: 1rem;">
      <button type="button" on:click={goToData} style="width: auto; background-color: #17a2b8;">
الاستعلام عن السجلات      </button>
      <button type="button" on:click={logout} style="width: auto; background-color: #6c757d;">
        تسجيل الخروج
      </button>
    </div>
  </div>

  <form on:submit|preventDefault={handleSubmit}>
    <div class="form-group">
      <label for="field1">اسم العميل</label>
      <input
        type="text"
        id="field1"
        bind:value={formData.field1}
        placeholder=" ادخل النص"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field2">الشخص المفوض
      </label>
      <input
        type="text"
        id="field2"
        bind:value={formData.field2}
        placeholder="ادخل النص"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field3">المبلغ المطلوب
      </label>
      <input
        type="text"
        id="field3"
        bind:value={formData.field3}
        placeholder="ادخل المبلغ"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field4">المبلغ المدفوع
      </label>
      <input
        type="text"
        id="field4"
        bind:value={formData.field4}
        placeholder="ادخل المبلغ"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field5">رقم السند
      </label>
      <input
        type="text"
        id="field5"
        bind:value={formData.field5}
        placeholder="ادخل الرقم"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field6">سعر الصرف</label>
      <input
        type="text"
        id="field6"
        bind:value={formData.field6}
        placeholder="ادخل سعر الصرف"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field7">0</label>
      <input
        type="text"
        id="field7"
        bind:value={formData.field7}
        placeholder="0"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="field8">0</label>
      <input
        type="text"
        id="field8"
        bind:value={formData.field8}
        placeholder="0"
        disabled={loading}
      />
    </div>

    {#if message}
      <div class={messageType}>{message}</div>
    {/if}

    <button type="submit" disabled={loading}>
      {loading ? 'Submitting...' : 'إدخال'}
    </button>
  </form>
</div>
