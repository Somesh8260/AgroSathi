'use client';

import { useSyncExternalStore } from 'react';

export interface NetworkStatus {
  isOnline: boolean;
  wasOffline: boolean;
  offlineSince: Date | null;
  lastOnlineAt: Date | null;
}

interface NetworkStoreState {
  isOnline: boolean;
  wasOffline: boolean;
  offlineSince: Date | null;
  lastOnlineAt: Date | null;
}

let storeState: NetworkStoreState = {
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  wasOffline: false,
  offlineSince: null,
  lastOnlineAt: null,
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    storeState = {
      ...storeState,
      isOnline: true,
      wasOffline: true,
      lastOnlineAt: new Date(),
    };
    notify();
    setTimeout(() => {
      storeState = { ...storeState, wasOffline: false };
      notify();
    }, 4000);
  });

  window.addEventListener('offline', () => {
    storeState = {
      ...storeState,
      isOnline: false,
      offlineSince: new Date(),
    };
    notify();
  });
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): NetworkStoreState {
  return storeState;
}

const serverState: NetworkStoreState = {
  isOnline: true,
  wasOffline: false,
  offlineSince: null,
  lastOnlineAt: null,
};

function getServerSnapshot(): NetworkStoreState {
  return serverState;
}

export function useNetworkStatus(): NetworkStatus {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
