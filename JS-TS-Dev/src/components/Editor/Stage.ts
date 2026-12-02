import { gsap } from 'gsap';
import { Component } from '../Component';
import { store } from '../../models/state';
import { html, prefersReducedMotion } from '../../utils/dom';
import type { EditorController } from '../../models/EditorController';
import type { Layer } from '../../types';

const FRAME_W = 1920;
const FRAME_H = 1080;

// The canvas: a 1920x1080 frame scaled to fit, with one layer that can be dragged,
// nudged with arrow keys and animated with the preset from the panel.
export class Stage extends Component {
  private frame: HTMLElement;
  private layerEl: HTMLElement;
  private media: HTMLImageElement;
  private tint: HTMLElement;
  private readout: HTMLElement;
  private scale = 1;
  private tl: gsap.core.Timeline | null = null;
  private animKey = '';
  private resize = new ResizeObserver(() => this.fit());

  constructor(private editor: EditorController) {
    super(
      html(`
      <main id="main" class="stage relative flex min-w-0 flex-1 items-center justify-center overflow-hidden bg-ink-800" tabindex="-1">
        <div class="frame relative overflow-hidden rounded-[3px] bg-ink-900 shadow-[0_20px_60px_-15px_rgb(0_0_0/0.8)] ring-1 ring-white/5">
          <div class="layer group absolute top-0 left-0 cursor-grab touch-none outline-none active:cursor-grabbing"
            tabindex="0" role="img" aria-roledescription="movable layer" aria-describedby="layer-help">
            <img class="media absolute inset-0 size-full object-cover will-change-transform select-none" src="/backdrop.jpg" alt="" draggable="false" />
            <div class="tint pointer-events-none absolute inset-0 mix-blend-color"></div>
            <div class="pointer-events-none absolute inset-0 ring-1 ring-transparent transition-shadow group-hover:ring-white/40 group-focus-visible:ring-2 group-focus-visible:ring-accent"></div>
          </div>
        </div>
        <p id="layer-help" class="sr-only">Drag or use the arrow keys to move the layer. Hold Shift to move faster.</p>
        <div class="readout pointer-events-none absolute bottom-4 left-4 rounded bg-black/50 px-2 py-1 font-mono text-[11px] text-ink-200 opacity-0 transition-opacity"></div>
      </main>
    `),
    );

    this.frame = this.el.querySelector('.frame')!;
    this.layerEl = this.el.querySelector('.layer')!;
    this.media = this.el.querySelector('.media')!;
    this.tint = this.el.querySelector('.tint')!;
    this.readout = this.el.querySelector('.readout')!;

    this.resize.observe(this.el);
    this.own(() => this.resize.disconnect());
    this.own(() => this.tl?.kill());

    this.own(store.select((s) => s.project.layer, (layer) => this.render(layer)));
    this.bindDrag();
    this.bindKeys();
  }

  // Local-only: the picked file stays on this device as an object URL.
  setImage(url: string): void {
    const prev = this.media.src;
    this.media.src = url;
    if (prev.startsWith('blob:')) URL.revokeObjectURL(prev);
    gsap.fromTo(this.media, { opacity: 0 }, { opacity: 1, duration: 0.4 });
  }

  togglePlay(): void {
    const { animate } = store.get().project.layer;
    this.editor.updateLayer({ animate: !animate });
  }

  private fit() {
    const pad = 64;
    const w = this.el.clientWidth - pad * 2;
    const h = this.el.clientHeight - pad * 2;
    this.scale = Math.max(0.05, Math.min(w / FRAME_W, h / FRAME_H));
    this.frame.style.width = `${FRAME_W * this.scale}px`;
    this.frame.style.height = `${FRAME_H * this.scale}px`;
    this.render(store.get().project.layer);
  }

  private render(layer: Layer) {
    const s = this.scale;
    Object.assign(this.layerEl.style, {
      width: `${layer.width * s}px`,
      height: `${layer.height * s}px`,
      transform: `translate(${layer.x * s}px, ${layer.y * s}px)`,
    });
    this.tint.style.backgroundColor = layer.tint;
    this.tint.style.opacity = String(layer.opacity / 100);
    this.layerEl.setAttribute(
      'aria-label',
      `Layer at ${layer.x}, ${layer.y}, ${layer.width} by ${layer.height} pixels`,
    );
    this.updateAnimation(layer);
  }

  private updateAnimation(layer: Layer) {
    const key = `${layer.animation}|${layer.speed}`;
    if (key !== this.animKey) {
      this.animKey = key;
      this.tl?.kill();
      gsap.set(this.media, { clearProps: 'all' });
      this.tl = this.buildTimeline(layer);
    }
    if (!this.tl) return;
    if (layer.animate && !prefersReducedMotion()) this.tl.play();
    else this.tl.pause();
  }

  private buildTimeline(layer: Layer): gsap.core.Timeline | null {
    if (layer.animation === 'none') return null;
    // speed 1..100 maps to a 6s..0.6s cycle
    const d = gsap.utils.mapRange(1, 100, 6, 0.6, layer.speed);
    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: d, ease: 'sine.inOut' } });
    switch (layer.animation) {
      case 'fade':
        tl.fromTo(this.media, { opacity: 1 }, { opacity: 0.25 });
        break;
      case 'slide':
        tl.fromTo(this.media, { xPercent: -6 }, { xPercent: 6 });
        break;
      case 'zoom':
        tl.fromTo(this.media, { scale: 1 }, { scale: 1.18, xPercent: 3, yPercent: -2 });
        break;
      case 'spin':
        tl.repeat(-1).yoyo(false).fromTo(this.media, { rotation: 0 }, { rotation: 360, ease: 'none', duration: d * 4 });
        break;
      case 'pulse':
        tl.fromTo(this.media, { scale: 1 }, { scale: 1.06, duration: d / 2, ease: 'power2.out' });
        break;
    }
    tl.pause();
    return tl;
  }

  private bindDrag() {
    this.on(this.layerEl, 'pointerdown', (ev) => {
      const e = ev as PointerEvent;
      if (e.button !== 0) return;
      this.layerEl.setPointerCapture(e.pointerId);
      this.layerEl.focus({ preventScroll: true });
      const start = { ...store.get().project.layer };
      const ox = e.clientX;
      const oy = e.clientY;
      this.readout.style.opacity = '1';

      const move = (m: PointerEvent) => {
        let x = Math.round(start.x + (m.clientX - ox) / this.scale);
        let y = Math.round(start.y + (m.clientY - oy) / this.scale);
        // Snap to frame edges and centre when close.
        const snap = 12 / this.scale;
        const cx = (FRAME_W - start.width) / 2;
        const cy = (FRAME_H - start.height) / 2;
        for (const t of [0, cx, FRAME_W - start.width]) if (Math.abs(x - t) < snap) x = Math.round(t);
        for (const t of [0, cy, FRAME_H - start.height]) if (Math.abs(y - t) < snap) y = Math.round(t);
        this.readout.textContent = `X ${x}  Y ${y}`;
        this.editor.updateLayer({ x, y });
      };
      const up = () => {
        this.readout.style.opacity = '0';
        this.layerEl.removeEventListener('pointermove', move);
        this.layerEl.removeEventListener('pointerup', up);
        this.layerEl.removeEventListener('pointercancel', up);
      };
      this.layerEl.addEventListener('pointermove', move);
      this.layerEl.addEventListener('pointerup', up);
      this.layerEl.addEventListener('pointercancel', up);
    });

    this.on(this.layerEl, 'dblclick', () => this.togglePlay());
  }

  private bindKeys() {
    this.on(this.layerEl, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      const step = e.shiftKey ? 10 : 1;
      const { x, y } = store.get().project.layer;
      const moves: Record<string, Partial<Layer>> = {
        ArrowLeft: { x: x - step },
        ArrowRight: { x: x + step },
        ArrowUp: { y: y - step },
        ArrowDown: { y: y + step },
      };
      if (moves[e.key]) {
        e.preventDefault();
        this.editor.updateLayer(moves[e.key]);
      }
    });
  }
}
