import type { Route } from '../types';

const ROUTES: Route[] = ['login', 'signup', 'editor'];

export class Router {
  private handler: ((route: Route) => void) | null = null;

  constructor(private fallback: Route = 'login') {
    window.addEventListener('hashchange', () => this.emit());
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

  current(): Route {
    const name = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] as Route;
    return ROUTES.includes(name) ? name : this.fallback;
  }

  private emit(): void {
    this.handler?.(this.current());
  }
}
