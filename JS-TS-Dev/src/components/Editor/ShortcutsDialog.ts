import { Component } from '../Component';
import { html } from '../../utils/dom';

const mod = navigator.platform.toLowerCase().includes('mac') ? '⌘' : 'Ctrl';

const ROWS: [string, string][] = [
  ['Undo', `${mod} Z`],
  ['Redo', `${mod} ⇧ Z`],
  ['Play / pause animation', 'Space'],
  ['Toggle properties panel', '\\'],
  ['Move layer', '← ↑ → ↓'],
  ['Move layer 10px', '⇧ + arrows'],
  ['Layers tool', 'L'],
  ['Brush tool', 'B'],
  ['Text tool', 'T'],
  ['Crop tool', 'C'],
  ['Show this list', '?'],
];

export class ShortcutsDialog extends Component<HTMLDialogElement> {
  constructor() {
    super(
      html(`
      <dialog class="shortcuts m-auto w-[380px] max-w-[calc(100vw-32px)] rounded-xl border border-white/10 bg-ink-600 p-0 text-ink-100 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-[2px] open:animate-rise"
        aria-labelledby="sc-title">
        <div class="flex items-center justify-between border-b border-white/6 px-5 py-4">
          <h2 id="sc-title" class="font-display text-[15px] font-bold tracking-[0.06em] uppercase">Keyboard Shortcuts</h2>
          <sp-action-button quiet size="s" class="close" label="Close">✕</sp-action-button>
        </div>
        <dl class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 px-5 py-4 text-[13px]">
          ${ROWS.map(
            ([label, keys]) => `
            <dt class="text-ink-200">${label}</dt>
            <dd class="m-0"><kbd class="rounded border border-white/10 bg-ink-900 px-1.5 py-0.5 font-sans text-[11px] text-ink-100">${keys}</kbd></dd>`,
          ).join('')}
        </dl>
        <p class="border-t border-white/6 px-5 py-3 text-[11px] text-ink-300">JIVE Video Tool · works offline, syncs when you’re back online.</p>
      </dialog>
    `) as HTMLDialogElement,
    );
    this.on(this.el.querySelector('.close')!, 'click', () => this.el.close());
    this.on(this.el, 'click', (e) => {
      if (e.target === this.el) this.el.close();
    });
  }

  toggle(): void {
    if (this.el.open) this.el.close();
    else this.el.showModal();
  }
}
