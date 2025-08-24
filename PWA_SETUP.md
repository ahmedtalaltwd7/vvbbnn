# PWA Setup Instructions

## Overview
Your SvelteKit Form App has been configured as a Progressive Web App (PWA) with offline support and installability features.

## Required Dependencies
Install the following dependencies to enable PWA functionality:

```bash
npm install --save-dev @vite-pwa/sveltekit vite-plugin-pwa workbox-window
```

## PWA Features Implemented

### 1. Web App Manifest (`/static/manifest.json`)
- **Name**: SvelteKit Form App
- **Short Name**: FormApp  
- **Theme Color**: #1976d2
- **Background Color**: #ffffff
- **Display Mode**: standalone
- **Start URL**: /
- **Icons**: 192x192 and 512x512 SVG icons

### 2. Service Worker (`/src/sw.js`)
Configured with multiple caching strategies:

- **CacheFirst**: Static assets (CSS, JS, images, fonts) - 30 days cache
- **NetworkFirst**: HTML documents and API routes - 7 days cache for documents, 5 minutes for API
- **StaleWhileRevalidate**: Manifest and service worker files
- **Offline Fallback**: Serves cached content when offline

### 3. Service Worker Registration (`/src/hooks.client.js`)
Features include:
- Automatic service worker registration in production
- Update notifications with user prompt
- Install prompt with floating install button
- Online/offline status indicator
- Automatic app installation detection

### 4. Vite Configuration (`/vite.config.js`)
- SvelteKitPWA plugin configured with inject manifest strategy
- Development mode enabled for testing
- Workbox configuration for asset caching

## Folder Structure
```
static/
├── icons/
│   ├── icon-192x192.svg
│   └── icon-512x512.svg
└── manifest.json

src/
├── sw.js
└── hooks.client.js
```

## Installation & Testing

1. **Install Dependencies**:
   ```bash
   npm install --save-dev @vite-pwa/sveltekit vite-plugin-pwa workbox-window
   ```

2. **Build for Production**:
   ```bash
   npm run build
   ```

3. **Preview Production Build**:
   ```bash
   npm run preview
   ```

4. **Test PWA Features**:
   - Open Chrome DevTools → Application → Service Workers
   - Check "Offline" to test offline functionality
   - Look for install prompt in address bar or floating button
   - Test on mobile devices for full PWA experience

## PWA Installation
- **Desktop**: Install button appears in browser address bar
- **Mobile**: "Add to Home Screen" option in browser menu
- **Automatic**: Floating install button appears for eligible users

## Offline Support
- Static assets cached for 30 days
- HTML pages cached for 7 days  
- API responses cached for 5 minutes
- Offline fallback to homepage when network unavailable
- Visual offline indicator when connection lost

## Icon Requirements
Current icons are SVG-based placeholders. For production:
1. Replace `/static/icons/icon-192x192.svg` with 192x192 PNG
2. Replace `/static/icons/icon-512x512.svg` with 512x512 PNG
3. Update manifest.json to use `image/png` type
4. Ensure icons are square and follow PWA icon guidelines

## Browser Support
- Chrome/Edge: Full PWA support
- Firefox: Service worker and manifest support
- Safari: Limited PWA support (iOS 11.3+)
- Mobile browsers: Install to home screen functionality

## Development Notes
- Service worker only registers in production builds
- Use `npm run preview` to test PWA features locally
- DevTools → Application tab for debugging PWA features
- Lighthouse audit for PWA compliance scoring
