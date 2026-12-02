type Variant = 'positive' | 'negative' | 'info' | 'neutral';

let region: HTMLElement | null = null;

function toastRegion(): HTMLElement {
  if (region?.isConnected) return region;
  region = document.createElement('div');
  region.className = 'pointer-events-none fixed bottom-10 left-1/2 z-[60] flex -translate-x-1/2 flex-col items-center gap-2';
  document.getElementById('theme')!.appendChild(region);
  return region;
}

export function toast(message: string, variant: Variant = 'neutral', timeout = 4000): void {
  const el = document.createElement('sp-toast');
  el.setAttribute('variant', variant);
  el.setAttribute('timeout', String(timeout));
  el.setAttribute('open', '');
  el.className = 'pointer-events-auto animate-rise';
  el.textContent = message;
  el.addEventListener('close', () => el.remove());
  toastRegion().appendChild(el);
  // Never let more than three stack up.
  const all = toastRegion().children;
  if (all.length > 3) all[0].remove();
}

export function announce(message: string): void {
  const el = document.getElementById('announcer');
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => (el.textContent = message));
}
