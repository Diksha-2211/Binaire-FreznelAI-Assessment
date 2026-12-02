import { store } from '../models/state';

// navigator.onLine only knows whether there's a network interface, not whether
// the internet is reachable (captive portals, dead wifi), so we also ping.
export class NetworkMonitor {
  private timer: number | undefined;

  constructor(private interval = 15000, private probeUrl = '/ping.txt') {}

  start(): void {
    window.addEventListener('online', this.check);
    window.addEventListener('offline', this.goOffline);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.check();
    });
    this.check();
    this.timer = window.setInterval(this.check, this.interval);
  }

  stop(): void {
    clearInterval(this.timer);
    window.removeEventListener('online', this.check);
    window.removeEventListener('offline', this.goOffline);
  }

  check = async (): Promise<void> => {
    if (!navigator.onLine) return this.goOffline();
    if (store.get().connection === 'offline') store.set({ connection: 'checking' });
    try {
      const res = await fetch(`${this.probeUrl}?t=${Date.now()}`, {
        method: 'HEAD',
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
      store.set({ connection: res.ok ? 'online' : 'offline' });
    } catch {
      this.goOffline();
    }
  };

  private goOffline = (): void => {
    store.set({ connection: 'offline' });
  };
}
