import { Component } from '../Component';
import { StatusIndicator } from './StatusIndicator';
import { store } from '../../models/state';
import { html } from '../../utils/dom';
import { toast } from '../../utils/feedback';
import type { EditorController } from '../../models/EditorController';

const isMac = navigator.platform.toLowerCase().includes('mac');
const mod = isMac ? '⌘' : 'Ctrl+';

export class TitleBar extends Component {
  private nameBtn: HTMLButtonElement;
  private nameInput: HTMLInputElement;
  private undoBtn: HTMLElement & { disabled: boolean };
  private redoBtn: HTMLElement & { disabled: boolean };

  constructor(private editor: EditorController, handlers: { onLogout: () => void; onInfo: () => void }) {
    super(
      html(`
      <header class="titlebar relative z-20 flex h-[38px] shrink-0 items-center border-b border-black/40 bg-ink-600 px-3 select-none">
        <div class="flex items-center gap-2">
          <div class="traffic group/lights flex items-center pr-1" role="group" aria-label="Window">
            <button type="button" class="light size-6 rounded-full border-[6px] border-transparent bg-clip-padding bg-[#ff5f57] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-ink-600 active:brightness-75" data-act="logout" aria-label="Sign out">
              <svg viewBox="0 0 12 12" class="size-3 opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"><path d="M4 4l4 4M8 4l-4 4" stroke="#4d0000" stroke-width="1.2"/></svg>
            </button>
            <button type="button" class="light size-6 rounded-full border-[6px] border-transparent bg-clip-padding bg-[#febc2e] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-ink-600 active:brightness-75" data-act="panel" aria-label="Toggle properties panel">
              <svg viewBox="0 0 12 12" class="size-3 opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"><path d="M3 6h6" stroke="#5a3d00" stroke-width="1.2"/></svg>
            </button>
            <button type="button" class="light size-6 rounded-full border-[6px] border-transparent bg-clip-padding bg-[#28c840] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-ink-600 active:brightness-75" data-act="fullscreen" aria-label="Toggle full screen">
              <svg viewBox="0 0 12 12" class="size-3 opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"><path d="M4 8V4.5L7.5 8zM8 4v3.5L4.5 4z" fill="#0b4d12"/></svg>
            </button>
          </div>
          <img src="/logo.png" alt="" class="size-[18px] rounded-[4px]" />
          <span class="font-display text-[14px] font-bold tracking-wide text-white">JIVE</span>
          <span class="text-[13px] text-ink-200">Video Tool</span>
        </div>

        <div class="absolute left-1/2 -translate-x-1/2">
          <button type="button" class="project-name max-w-[320px] truncate rounded px-2 py-0.5 text-[13px] font-medium text-ink-100 outline-none transition-colors hover:bg-white/6 focus-visible:ring-2 focus-visible:ring-accent active:bg-white/10"
            title="Rename project"></button>
          <input class="project-input hidden w-[240px] rounded border border-accent bg-ink-900 px-2 py-0.5 text-center text-[13px] text-ink-100 outline-none"
            aria-label="Project name" maxlength="60" />
        </div>

        <div class="ml-auto flex items-center gap-1">
          <span class="status-slot mr-2"></span>
          <sp-action-button quiet size="s" class="bar-btn" data-act="share" label="Copy share link">
            <sp-icon-reply slot="icon"></sp-icon-reply>
            <sp-tooltip self-managed placement="bottom">Copy share link</sp-tooltip>
          </sp-action-button>
          <sp-action-button quiet size="s" class="bar-btn" data-act="undo" label="Undo (${mod}Z)" aria-keyshortcuts="${isMac ? 'Meta+Z' : 'Control+Z'}">
            <sp-icon-undo slot="icon"></sp-icon-undo>
            <sp-tooltip self-managed placement="bottom">Undo (${mod}Z)</sp-tooltip>
          </sp-action-button>
          <sp-action-button quiet size="s" class="bar-btn" data-act="redo" label="Redo (${mod}\u21e7Z)" aria-keyshortcuts="${isMac ? 'Meta+Shift+Z' : 'Control+Shift+Z'}">
            <sp-icon-redo slot="icon"></sp-icon-redo>
            <sp-tooltip self-managed placement="bottom">Redo (${mod}\u21e7Z)</sp-tooltip>
          </sp-action-button>
          <sp-action-button quiet size="s" class="bar-btn" data-act="magic" label="Surprise me - random animation">
            <sp-icon-magic-wand slot="icon"></sp-icon-magic-wand>
            <sp-tooltip self-managed placement="bottom">Surprise me - random animation</sp-tooltip>
          </sp-action-button>
          <sp-action-button quiet size="s" class="bar-btn" data-act="fullscreen" label="Toggle full screen">
            <sp-icon-minimize slot="icon"></sp-icon-minimize>
            <sp-tooltip self-managed placement="bottom">Toggle full screen</sp-tooltip>
          </sp-action-button>
          <sp-action-button quiet size="s" class="bar-btn" data-act="info" label="Keyboard shortcuts">
            <sp-icon-info slot="icon"></sp-icon-info>
            <sp-tooltip self-managed placement="bottom">Keyboard shortcuts</sp-tooltip>
          </sp-action-button>
        </div>
      </header>
    `),
    );

    this.nameBtn = this.el.querySelector('.project-name')!;
    this.nameInput = this.el.querySelector('.project-input')!;
    this.undoBtn = this.el.querySelector('sp-action-button[data-act="undo"]')!;
    this.redoBtn = this.el.querySelector('sp-action-button[data-act="redo"]')!;

    new StatusIndicator().mount(this.el.querySelector('.status-slot')!);

    this.own(
      store.select((s) => s.project.name, (name) => {
        this.nameBtn.textContent = name;
        document.title = `${name} — JIVE Video Tool`;
      }),
    );
    this.own(store.select((s) => s.project, () => this.syncHistoryButtons()));

    this.on(this.el, 'click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
      if (!btn) return;
      switch (btn.dataset.act) {
        case 'undo': return editor.undo();
        case 'redo': return editor.redo();
        case 'panel': return editor.togglePanel();
        case 'logout': return handlers.onLogout();
        case 'info': return handlers.onInfo();
        case 'fullscreen': return this.toggleFullscreen();
        case 'share': return this.copyLink();
        case 'magic': return this.surprise();
      }
    });

    this.on(this.nameBtn, 'click', () => this.startRename());
    this.on(this.nameInput, 'keydown', (e) => {
      const key = (e as KeyboardEvent).key;
      if (key === 'Enter') this.finishRename(true);
      if (key === 'Escape') this.finishRename(false);
    });
    this.on(this.nameInput, 'blur', () => this.finishRename(true));
  }

  private syncHistoryButtons() {
    this.undoBtn.disabled = !this.editor.history.canUndo;
    this.redoBtn.disabled = !this.editor.history.canRedo;
  }

  private startRename() {
    this.nameInput.value = store.get().project.name;
    this.nameBtn.classList.add('hidden');
    this.nameInput.classList.remove('hidden');
    this.nameInput.focus();
    this.nameInput.select();
  }

  private finishRename(save: boolean) {
    if (this.nameInput.classList.contains('hidden')) return;
    if (save) this.editor.rename(this.nameInput.value);
    this.nameInput.classList.add('hidden');
    this.nameBtn.classList.remove('hidden');
    this.nameBtn.focus();
  }

  private toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  private async copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      toast('Link copied to clipboard', 'positive', 2000);
    } catch {
      toast('Couldn’t copy the link', 'negative', 2000);
    }
  }

  private surprise() {
    const options = ['fade', 'slide', 'zoom', 'spin', 'pulse'] as const;
    const current = store.get().project.layer.animation;
    const pool = options.filter((o) => o !== current);
    this.editor.updateLayer({
      animation: pool[Math.floor(Math.random() * pool.length)],
      speed: 20 + Math.round(Math.random() * 60),
      animate: true,
    });
  }
}
