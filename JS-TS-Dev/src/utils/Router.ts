import type { Route } from '../types';

const ROUTES: Route[] = ['login', 'signup', 'editor'];

export class Router {
  private handler: ((route: Route) => void) | null = null;
  private last: Route;

  constructor(private fallback: Route = 'login') {
    this.last = fallback;
    // In-page anchors like #transform are for :target, not routes - leave them alone.
    window.addEventListener('hashchange', () => {
      if (this.isRouteHash()) this.emit();
    });
  }

  onChange(handler: (route: Route) => void): void {
    this.handler = handler;
    this.emit();
  }

  go(route: Route, replace = false): void {
    const hash = `#/${route}`;
    if (location.hash === hash) return this.emit();
    if (replace) {
      history.replaceState(null, '', hash);
      this.emit();
    } else {
      location.hash = hash;
    }
  }

  private isRouteHash(): boolean {
    return location.hash === '' || location.hash.startsWith('#/');
  }

  current(): Route {
    if (!this.isRouteHash()) return this.last;
    const name = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] as Route;
    return ROUTES.includes(name) ? name : this.fallback;
  }

  private emit(): void {
    this.last = this.current();
    this.handler?.(this.last);
  }
}
