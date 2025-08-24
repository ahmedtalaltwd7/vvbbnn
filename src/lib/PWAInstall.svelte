<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  let deferredPrompt = null;
  let showInstallButton = false;
  let isInstalled = false;

  onMount(() => {
    if (!browser) return;

    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      isInstalled = true;
      return;
    }

    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      showInstallButton = true;
    });

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
      isInstalled = true;
      showInstallButton = false;
      deferredPrompt = null;
    });
  });

  async function handleInstall() {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('PWA installation accepted');
    }
    
    deferredPrompt = null;
    showInstallButton = false;
  }
</script>

{#if showInstallButton && !isInstalled}
  <button 
    class="pwa-install-btn" 
    on:click={handleInstall}
    aria-label="Install app to home screen"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
    </svg>
    Install App
  </button>
{/if}

<style>
  .pwa-install-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #1976d2;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(25, 118, 210, 0.3);
    z-index: 1000;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pwa-install-btn:hover {
    background: #1565c0;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(25, 118, 210, 0.4);
  }

  .pwa-install-btn:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    .pwa-install-btn {
      bottom: 16px;
      right: 16px;
      padding: 10px 16px;
      font-size: 13px;
    }
  }
</style>
