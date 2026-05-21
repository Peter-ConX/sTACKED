import { Platform } from 'react-native';

type NetworkListener = (online: boolean) => void;

let _isOnline = true;
const listeners = new Set<NetworkListener>();

function getWebOnline(): boolean {
  if (typeof navigator !== 'undefined' && 'onLine' in navigator) {
    return navigator.onLine;
  }
  return true;
}

export const networkService = {
  get isOnline() {
    return _isOnline;
  },

  setOnline(value: boolean) {
    if (_isOnline === value) return;
    _isOnline = value;
    listeners.forEach((fn) => fn(value));
  },

  subscribe(listener: NetworkListener): () => void {
    listeners.add(listener);
    listener(_isOnline);
    return () => listeners.delete(listener);
  },

  async checkConnectivity(): Promise<boolean> {
    if (Platform.OS === 'web') {
      const online = getWebOnline();
      this.setOnline(online);
      return online;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      await fetch('https://clients3.google.com/generate_204', {
        method: 'HEAD',
        signal: controller.signal,
      });
      clearTimeout(timeout);
      this.setOnline(true);
      return true;
    } catch {
      this.setOnline(false);
      return false;
    }
  },
};