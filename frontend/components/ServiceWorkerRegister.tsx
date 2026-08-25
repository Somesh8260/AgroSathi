'use client';

import { useEffect } from 'react';

export const ServiceWorkerRegister: React.FC = () => {
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      window.location.protocol.startsWith('http')
    ) {
      // Register service worker after window load to prevent blocking initial render
      const registerSW = () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => {
            console.log('[AgroSathi SW] Registered successfully with scope:', registration.scope);
          })
          .catch((error) => {
            // Fail silently or log info in sandboxed / iframe environments
            console.info('[AgroSathi SW] Service Worker registration skipped/failed:', error?.message || error);
          });
      };

      if (document.readyState === 'complete') {
        registerSW();
      } else {
        window.addEventListener('load', registerSW);
        return () => window.removeEventListener('load', registerSW);
      }
    }
  }, []);

  return null;
};
