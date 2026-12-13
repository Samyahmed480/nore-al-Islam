/* نور الإسلام — PWA bootstrap: service worker registration + install prompt */
(function () {
  'use strict';

  var isSecure = location.protocol === 'https:' ||
                 location.hostname === 'localhost' ||
                 location.hostname === '127.0.0.1';

  if ('serviceWorker' in navigator && isSecure) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (reg) {
        // Pick up a new shell version without needing a hard reload.
        reg.addEventListener('updatefound', function () {
          var sw = reg.installing;
          if (!sw) return;
          sw.addEventListener('statechange', function () {
            if (sw.state === 'installed' && navigator.serviceWorker.controller) {
              sw.postMessage('SKIP_WAITING');
            }
          });
        });
      }).catch(function (err) {
        console.warn('[PWA] Service worker registration failed:', err);
      });
    });
  }

  // Let the browser keep its own install affordance (we do not suppress the
  // event), and expose a flag so the UI can offer "install" if wanted later.
  window.addEventListener('beforeinstallprompt', function (e) {
    window.__deferredInstallPrompt = e;
    document.documentElement.setAttribute('data-pwa-installable', 'true');
    document.dispatchEvent(new CustomEvent('pwa-installable'));
  });

  window.addEventListener('appinstalled', function () {
    window.__deferredInstallPrompt = null;
  });
})();
