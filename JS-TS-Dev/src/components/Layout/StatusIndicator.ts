import { Component } from '../Component';
import { store } from '../../models/state';
import { html } from '../../utils/dom';
import { announce, toast } from '../../utils/feedback';
import type { ConnectionState, SyncState } from '../../types';

const LABEL: Record<ConnectionState, string> = {
  online: 'Online',
  offline: 'Offline',
  checking: 'Reconnecting',
};

export class StatusIndicator extends Component {
  private dot: HTMLElement;
  private text: HTMLElement;
  private detail: HTMLElement;
  private last: ConnectionState | null = null;

  constructor() {
    super(
      html(`
        <button type="button" class="status group relative flex h-6 items-center gap-1.5 rounded-full border border-white/8 bg-ink-900/60 pr-2.5 pl-2 text-[11px] font-medium text-ink-200 outline-none transition-colors hover:border-white/15 hover:text-ink-100 focus-visible:ring-2 focus-visible:ring-accent active:scale-95"
          aria-describedby="status-detail">
          <span class="status-dot size-2 rounded-full transition-colors duration-300" aria-hidden="true"></span>
          <span class="status-text"></span>
          <span id="status-detail" role="tooltip" class="status-detail pointer-events-none absolute top-[calc(100%+8px)] right-0 z-50 w-56 rounded-lg border border-white/10 bg-ink-600 p-3 text-left text-[12px] leading-snug font-normal text-ink-200 opacity-0 shadow-2xl transition-[opacity,transform] duration-150 -translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"></span>
        </button>
      `),
    );
    this.dot = this.el.querySelector('.status-dot')!;
    this.text = this.el.querySelector('.status-text')!;
    this.detail = this.el.querySelector('.status-detail')!;

    this.own(store.select((s) => s.connection, (c) => this.renderConnection(c)));
    this.own(store.select((s) => s.sync, () => this.renderDetail()));
    this.own(store.select((s) => s.pendingWrites, () => this.renderDetail()));
  }

  private renderConnection(state: ConnectionState) {
    this.el.dataset.state = state;
    this.text.textContent = LABEL[state];
    this.dot.className = 'status-dot size-2 rounded-full transition-colors duration-300 ' + {
      online: 'bg-ok text-ok animate-pulse-dot',
      offline: 'bg-danger text-danger',
      checking: 'bg-accent text-accent animate-pulse',
    }[state];
    this.el.setAttribute('aria-label', `Connection: ${LABEL[state]}`);
    this.renderDetail();

    if (this.last && state !== 'checking' && state !== this.last) {
      if (state === 'offline') {
        toast('You’re offline. Changes are saved on this device and will sync later.', 'negative');
      } else if (this.last === 'offline' || this.last === 'checking') {
        toast('Back online. Syncing your changes…', 'positive');
      }
      announce(state === 'online' ? 'Back online' : 'You are offline');
    }
    if (state !== 'checking') this.last = state;
  }

  private renderDetail() {
    const { connection, sync, pendingWrites } = store.get();
    const syncText: Record<SyncState, string> = {
      synced: 'All changes saved to the cloud.',
      pending: pendingWrites
        ? `${pendingWrites} change${pendingWrites > 1 ? 's' : ''} waiting to sync.`
        : 'Saving…',
      error: 'Couldn’t save the last change. It will retry automatically.',
    };
    const head =
      connection === 'offline'
        ? '<strong class="text-ink-100">Working offline</strong><br>Everything still works - edits are kept locally.'
        : connection === 'checking'
          ? '<strong class="text-ink-100">Checking connection…</strong>'
          : '<strong class="text-ink-100">Connected</strong>';
    this.detail.innerHTML = `${head}<br><span class="mt-1 block text-ink-300">${syncText[sync]}</span>`;
  }
}
