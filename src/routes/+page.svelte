<script>
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  
  let username = '';
  let password = '';
  let error = '';
  let loading = false;

  async function handleLogin() {
    if (!username || !password) {
      error = 'الرجاء إدخال اسم المستخدم وكلمة المرور';
      return;
    }

    loading = true;
    error = '';

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (response.ok) {
        // Store session in localStorage
        if (browser) {
          localStorage.setItem('session', JSON.stringify(result.session));
        }
        goto('/form');
      } else {
        error = result.error || 'فشل تسجيل الدخول';
      }
    } catch (err) {
      error = 'خطأ في الشبكة. الرجاء المحاولة مرة أخرى.';
    } finally {
      loading = false;
    }
  }
</script>

<div class="container">
  <h1>تسجيل الدخول</h1>
  
  <form on:submit|preventDefault={handleLogin}>
    <div class="form-group">
      <label for="username">اسم المستخدم:</label>
      <input
        type="text"
        id="username"
        bind:value={username}
        placeholder="اسم المستخدم"
        disabled={loading}
      />
    </div>

    <div class="form-group">
      <label for="password">كلمة المرور:</label>
      <input
        type="password"
        id="password"
        bind:value={password}
        placeholder="كلمة المرور"
        disabled={loading}
      />
    </div>

    {#if error}
      <div class="error">{error}</div>
    {/if}

    <button type="submit" disabled={loading}>
      {loading ? 'تسجيل الدخول...' : 'تسجيل الدخول'}
    </button>
  </form>

  <div style="margin-top: 1rem; text-align: center; color: #666; font-size: 0.875rem;">
    <p>الرجاء استخدام بيانات الاعتماد: اسم المستخدم = "user", كلمة المرور = "pass"</p>
  </div>
</div>
