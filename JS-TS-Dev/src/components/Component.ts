// Tiny base class: owns a root element and cleans up its subscriptions/listeners on destroy.
export abstract class Component<E extends HTMLElement = HTMLElement> {
  readonly el: E;
  private cleanups: Array<() => void> = [];

  constructor(el: E) {
    this.el = el;
  }

  protected own(cleanup: () => void): void {
    this.cleanups.push(cleanup);
  }

  protected on<K extends keyof HTMLElementEventMap>(
    target: EventTarget,
    type: K | string,
    handler: (e: HTMLElementEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ): void {
    target.addEventListener(type, handler as EventListener, options);
    this.own(() => target.removeEventListener(type, handler as EventListener, options));
  }

  mount(parent: HTMLElement): this {
    parent.appendChild(this.el);
    return this;
  }

  destroy(): void {
    this.cleanups.splice(0).forEach((fn) => fn());
    this.el.remove();
  }
}
