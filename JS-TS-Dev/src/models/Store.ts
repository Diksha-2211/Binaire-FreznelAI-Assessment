type Listener<T> = (state: T, prev: T) => void;

export class Store<T extends object> {
  private state: T;
  private listeners = new Set<Listener<T>>();

  constructor(initial: T) {
    this.state = initial;
  }

  get(): Readonly<T> {
    return this.state;
  }

  set(patch: Partial<T> | ((state: T) => Partial<T>)): void {
    const prev = this.state;
    const next = typeof patch === 'function' ? patch(prev) : patch;
    this.state = { ...prev, ...next };
    this.listeners.forEach((fn) => fn(this.state, prev));
  }

  subscribe(fn: Listener<T>): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  // Only fires when the picked slice actually changes, so views don't re-render on unrelated updates.
  select<K>(pick: (state: T) => K, fn: (value: K) => void, immediate = true): () => void {
    let current = pick(this.state);
    if (immediate) fn(current);
    return this.subscribe((state) => {
      const value = pick(state);
      if (!Object.is(value, current)) {
        current = value;
        fn(value);
      }
    });
  }
}
