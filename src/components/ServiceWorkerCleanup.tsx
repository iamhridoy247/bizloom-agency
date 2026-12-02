'use client';

import { useEffect } from 'react';

const SW_CLEANUP_KEY = 'bizloom-sw-cleanup-done';

/**
 * Unregisters any lingering service workers and clears Cache Storage entries
 * on the current origin so stale chunks are never served.
 */
export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    let cancelled = false;

    const cleanupServiceWorkers = async () => {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        if (registrations.length === 0) {
          window.sessionStorage.removeItem(SW_CLEANUP_KEY);
          return;
        }

        const hadController = Boolean(navigator.serviceWorker.controller);
        await Promise.all(registrations.map((registration) => registration.unregister()));

        if ('caches' in window) {
          const cacheKeys = await window.caches.keys();
          await Promise.all(cacheKeys.map((key) => window.caches.delete(key)));
        }

        if (!cancelled && hadController && !window.sessionStorage.getItem(SW_CLEANUP_KEY)) {
          window.sessionStorage.setItem(SW_CLEANUP_KEY, '1');
          window.location.reload();
        }
      } catch {
        // Ignore cleanup errors in restricted browser contexts.
      }
    };

    cleanupServiceWorkers();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
