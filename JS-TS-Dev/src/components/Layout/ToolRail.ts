import { Component } from '../Component';
import { store } from '../../models/state';
import { html } from '../../utils/dom';
import type { Tool } from '../../types';

export interface RailItem {
  id: string;
  icon: string;
  label: string;
  key?: string;
  tool?: Tool;
}

type ActionButton = HTMLElement & { selected: boolean; tabIndex: number };

// Vertical icon strip with roving tabindex: one tab stop, arrow keys move between buttons.
export class ToolRail extends Component {
  private buttons: ActionButton[];

  constructor(
    side: 'left' | 'right',
    top: RailItem[],
    bottom: RailItem[],
    onAction: (id: string) => void,
  ) {
    const placement = side === 'left' ? 'right' : 'left';
    const btn = (i: RailItem) => `
      <sp-action-button quiet size="m" class="rail-btn" data-id="${i.id}" label="${i.label}"
        ${i.tool ? `data-tool="${i.tool}" toggles emphasized` : ''} ${i.key ? `aria-keyshortcuts="${i.key}"` : ''} tabindex="-1">
        <${i.icon} slot="icon"></${i.icon}>
        <sp-tooltip self-managed placement="${placement}" offset="10">${i.label}${i.key ? ` · ${i.key}` : ''}</sp-tooltip>
      </sp-action-button>`;

    super(
      html(`
      <nav class="rail rail-${side} flex w-[44px] shrink-0 flex-col items-center justify-between bg-ink-700 py-3 ${side === 'left' ? 'border-r' : 'border-l'} border-black/30"
        aria-label="${side === 'left' ? 'Project' : 'Tools'}">
        <div class="flex flex-col items-center gap-1.5" role="toolbar" aria-orientation="vertical" aria-label="${side === 'left' ? 'Project actions' : 'Editing tools'}">${top.map(btn).join('')}</div>
        <div class="flex flex-col items-center gap-1.5" role="toolbar" aria-orientation="vertical" aria-label="${side === 'left' ? 'Session' : 'Panels'}">${bottom.map(btn).join('')}</div>
      </nav>
    `),
    );

    this.buttons = [...this.el.querySelectorAll<ActionButton>('sp-action-button')];
    this.buttons[0].tabIndex = 0;

    this.on(this.el, 'click', (e) => {
      const b = (e.target as HTMLElement).closest<ActionButton>('sp-action-button');
      if (!b) return;
      this.setRoving(b);
      onAction(b.dataset.id!);
      // `toggles` flips the button on its own; the store is the source of truth, so re-sync.
      this.syncTools(store.get().tool);
    });

    this.on(this.el, 'keydown', (e) => {
      const ev = e as KeyboardEvent;
      const i = this.buttons.indexOf(document.activeElement as ActionButton);
      if (i < 0) return;
      let next = -1;
      if (ev.key === 'ArrowDown') next = (i + 1) % this.buttons.length;
      if (ev.key === 'ArrowUp') next = (i - 1 + this.buttons.length) % this.buttons.length;
      if (ev.key === 'Home') next = 0;
      if (ev.key === 'End') next = this.buttons.length - 1;
      if (next >= 0) {
        ev.preventDefault();
        this.setRoving(this.buttons[next]);
        this.buttons[next].focus();
      }
    });

    this.own(store.select((s) => s.tool, (tool) => this.syncTools(tool)));
  }

  private syncTools(tool: Tool) {
    this.buttons.forEach((b) => {
      if (b.dataset.tool) b.selected = b.dataset.tool === tool;
    });
  }

  private setRoving(target: ActionButton) {
    this.buttons.forEach((b) => (b.tabIndex = b === target ? 0 : -1));
  }
}
