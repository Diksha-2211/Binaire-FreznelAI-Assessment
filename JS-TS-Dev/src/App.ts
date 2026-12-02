import { AuthService } from './auth/AuthService';
import { NetworkMonitor } from './offline/NetworkMonitor';
import { AuthPage } from './pages/AuthPage';
import { EditorPage } from './pages/EditorPage';
import { store } from './models/state';
import { Router } from './utils/Router';
import { Transitions } from './utils/Transitions';
import { toast } from './utils/feedback';
import type { Route } from './types';
import type { Component } from './components/Component';

export class App {
  private auth = new AuthService();
  private network = new NetworkMonitor();
  private router = new Router('login');
  private page: Component | null = null;
  private pageRoute: Route | null = null;
  private busy = Promise.resolve();

  constructor(private root: HTMLElement) {}

  start(): void {
    this.network.start();
    this.showSplash();

    // Wait for Firebase to tell us whether there's a saved session before routing.
    store.select((s) => s.authReady, (ready) => {
      if (!ready) return;
      this.router.onChange((route) => this.navigate(route));
    });

    store.select((s) => s.user?.uid ?? null, () => {
      if (store.get().authReady) this.navigate(this.router.current());
    }, false);
  }

  private navigate(requested: Route) {
    const signedIn = !!store.get().user;
    let route = requested;
    if (route === 'editor' && !signedIn) route = 'login';
    if (route !== 'editor' && signedIn) route = 'editor';
    if (route !== requested) return this.router.go(route, true);

    // Chain renders so fast route changes don't overlap transitions.
    this.busy = this.busy.then(() => this.render(route));
  }

  private async render(route: Route) {
    if (route === this.pageRoute) return;
    store.set({ route });

    if (this.page) {
      await Transitions.leave(this.page.el);
      this.page.destroy();
    } else {
      this.root.replaceChildren();
    }

    if (route === 'editor') {
      const page = new EditorPage(() => this.logout()).mount(this.root);
      this.page = page;
      Transitions.enterEditor(page.el);
    } else {
      const page = new AuthPage(route, this.auth).mount(this.root);
      this.page = page;
      Transitions.enterAuth(page.el);
      page.focusFirst();
    }
    this.pageRoute = route;
  }

  private async logout() {
    const { pendingWrites, connection } = store.get();
    if (pendingWrites > 0 && connection === 'offline') {
      const ok = confirm('You have changes that haven’t synced yet. Sign out anyway? They’ll be lost.');
      if (!ok) return;
    }
    await this.auth.logOut();
    toast('Signed out', 'neutral', 2000);
  }

  private showSplash() {
    this.root.innerHTML = `
      <div class="grid h-full place-items-center bg-ink-800" role="status" aria-label="Loading">
        <div class="flex flex-col items-center gap-4">
          <img src="/logo.png" alt="" class="size-12 animate-[spin_2.4s_linear_infinite] rounded-full" />
          <span class="font-display text-[13px] font-semibold tracking-[0.2em] text-ink-300">JIVE</span>
        </div>
      </div>`;
  }
}
