import { Component } from '../Component';
import { store } from '../../models/state';
import { html } from '../../utils/dom';
import type { EditorController } from '../../models/EditorController';
import type { Layer, LayerAnimation } from '../../types';

type ValueEl = HTMLElement & { value: number | string; checked?: boolean };

const ANIMATIONS: { value: LayerAnimation; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'fade', label: 'Fade In / Out' },
  { value: 'slide', label: 'Slide' },
  { value: 'zoom', label: 'Ken Burns Zoom' },
  { value: 'spin', label: 'Spin' },
  { value: 'pulse', label: 'Pulse' },
];

const SWATCHES = ['#e5482f', '#e8873a', '#f4c542', '#3ccf7a', '#3a9bf4', '#9b6bff', '#ffffff'];

export class PropertiesPanel extends Component {
  private fields = new Map<keyof Layer, ValueEl>();
  private hexInput: HTMLInputElement;
  private swatch: HTMLElement;

  constructor(private editor: EditorController) {
    const num = (key: string, axis: string, label: string) => `
      <label class="num-field" data-key="${key}">
        <span aria-hidden="true" data-scrub="${key}">${axis}</span>
        <input type="text" inputmode="numeric" name="${key}" aria-label="${label}" autocomplete="off" />
      </label>`;

    super(
      html(`
      <aside id="properties" class="panel flex w-[288px] shrink-0 flex-col overflow-hidden border-l border-black/30 bg-ink-600" aria-label="Properties">
        <div class="flex items-center justify-between px-4 pt-4 pb-1">
          <h2 class="font-display text-[15px] font-bold tracking-[0.06em] text-white uppercase">Layer Properties</h2>
          <sp-action-button quiet size="s" class="reset-btn" label="Reset layer">Reset</sp-action-button>
        </div>

        <div class="flex-1 overflow-y-auto overscroll-contain">
          <section id="layer-animation" class="panel-section" aria-labelledby="sec-anim">
            <h3 id="sec-anim" class="section-title">Layer Animation</h3>
            <sp-field-label for="animation" size="s">Animation Preset</sp-field-label>
            <sp-picker id="animation" size="s" class="w-full" label="Animation preset">
              ${ANIMATIONS.map((a) => `<sp-menu-item value="${a.value}">${a.label}</sp-menu-item>`).join('')}
            </sp-picker>
            <sp-slider id="opacity" class="mt-3 w-full" label="Opacity" min="0" max="100" step="1" size="s"
              format-options='{"style":"unit","unit":"percent"}' editable></sp-slider>
          </section>

          <section id="transform" class="panel-section" aria-labelledby="sec-transform">
            <h3 id="sec-transform" class="section-title">Transform</h3>
            <span class="field-label" id="lbl-pos">Position</span>
            <div class="grid grid-cols-2 gap-2" role="group" aria-labelledby="lbl-pos">
              ${num('x', 'X', 'Position X')}
              ${num('y', 'Y', 'Position Y')}
            </div>
            <span class="field-label mt-3" id="lbl-size">Size</span>
            <div class="grid grid-cols-2 gap-2" role="group" aria-labelledby="lbl-size">
              ${num('width', 'W', 'Width')}
              ${num('height', 'H', 'Height')}
            </div>
          </section>

          <section id="animate-properties" class="panel-section" aria-labelledby="sec-props">
            <h3 id="sec-props" class="section-title">Animation Properties</h3>
            <div class="flex items-center justify-between">
              <label for="animate" class="text-[12px] text-ink-200">Play Animation</label>
              <sp-switch id="animate" emphasized size="s"><span class="sr-only">Play animation</span></sp-switch>
            </div>
            <sp-slider id="speed" class="mt-2 w-full" label="Animation Speed" min="1" max="100" step="1" size="s" editable></sp-slider>

            <span class="field-label mt-3" id="lbl-tint">Tint Colour</span>
            <div class="flex items-center gap-2" role="group" aria-labelledby="lbl-tint">
              <label class="num-field flex-1">
                <span aria-hidden="true">Hex</span>
                <span class="tint-swatch size-4 shrink-0 rounded-full border border-white/20" aria-hidden="true"></span>
                <input class="hex-input !text-left uppercase" type="text" maxlength="7" spellcheck="false" aria-label="Tint hex colour" />
              </label>
              <label class="tint-picker relative grid size-7 cursor-pointer place-items-center rounded-[5px] bg-ink-900 outline-none transition-colors hover:bg-ink-500 focus-within:ring-2 focus-within:ring-accent">
                <input type="color" class="absolute inset-0 cursor-pointer opacity-0" aria-label="Pick tint colour" />
                <sp-icon-color-palette size="s"></sp-icon-color-palette>
              </label>
            </div>
            <sp-swatch-group class="presets mt-2.5" selects="single" size="xs" rounding="full" aria-label="Preset tints">
              ${SWATCHES.map((c) => `<sp-swatch color="${c}" value="${c}" label="${c}"></sp-swatch>`).join('')}
            </sp-swatch-group>
          </section>
        </div>
      </aside>
    `),
    );

    this.hexInput = this.el.querySelector('.hex-input')!;
    this.swatch = this.el.querySelector('.tint-swatch')!;

    (['animation', 'opacity', 'animate', 'speed'] as const).forEach((k) => {
      this.fields.set(k, this.el.querySelector<ValueEl>(`#${k}`)!);
    });
    (['x', 'y', 'width', 'height'] as const).forEach((k) => {
      this.fields.set(k, this.el.querySelector<HTMLInputElement>(`input[name="${k}"]`) as unknown as ValueEl);
    });

    this.bindInputs();
    this.own(store.select((s) => s.project.layer, (layer) => this.render(layer)));
    this.own(
      store.select((s) => s.panelOpen, (open) => {
        this.el.hidden = !open;
      }),
    );
  }

  private bindInputs() {
    const e = this.editor;
    const f = (k: keyof Layer) => this.fields.get(k)!;

    this.on(f('animation'), 'change', () => e.updateLayer({ animation: f('animation').value as LayerAnimation }));
    this.on(f('opacity'), 'input', () => e.updateLayer({ opacity: Number(f('opacity').value) }));
    this.on(f('speed'), 'input', () => e.updateLayer({ speed: Number(f('speed').value) }));
    this.on(f('animate'), 'change', () => e.updateLayer({ animate: !!f('animate').checked }));
    this.on(this.el.querySelector('.reset-btn')!, 'click', () => e.reset());

    (['x', 'y', 'width', 'height'] as const).forEach((k) => {
      const input = f(k) as unknown as HTMLInputElement;
      const min = k === 'width' || k === 'height' ? 16 : -10000;
      const apply = () => {
        const n = Math.round(Number(input.value.replace(/[^\d.-]/g, '')));
        if (Number.isFinite(n)) e.updateLayer({ [k]: Math.max(min, Math.min(10000, n)) });
        else input.value = String(store.get().project.layer[k]);
      };
      this.on(input, 'change', apply);
      this.on(input, 'keydown', (ev) => {
        const kev = ev as KeyboardEvent;
        if (kev.key === 'Enter') return apply();
        if (kev.key !== 'ArrowUp' && kev.key !== 'ArrowDown') return;
        kev.preventDefault();
        const step = (kev.shiftKey ? 10 : 1) * (kev.key === 'ArrowUp' ? 1 : -1);
        e.updateLayer({ [k]: Math.max(min, (store.get().project.layer[k] as number) + step) });
      });
    });

    // Drag the X / Y / W / H letters left-right to scrub values, like in Figma or AE.
    this.el.querySelectorAll<HTMLElement>('[data-scrub]').forEach((handle) => {
      const key = handle.dataset.scrub as 'x' | 'y' | 'width' | 'height';
      this.on(handle, 'pointerdown', (ev) => {
        const pe = ev as PointerEvent;
        pe.preventDefault();
        handle.setPointerCapture(pe.pointerId);
        const startX = pe.clientX;
        const start = store.get().project.layer[key];
        const move = (m: PointerEvent) => {
          const delta = Math.round((m.clientX - startX) * (m.shiftKey ? 10 : 1));
          e.updateLayer({ [key]: Math.max(key === 'x' || key === 'y' ? -10000 : 16, start + delta) });
        };
        const up = () => {
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', up);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
      });
    });

    const setTint = (value: string) => {
      const hex = value.startsWith('#') ? value : `#${value}`;
      if (/^#[0-9a-f]{6}$/i.test(hex)) e.updateLayer({ tint: hex.toLowerCase() });
      else this.hexInput.value = store.get().project.layer.tint.toUpperCase();
    };
    this.on(this.hexInput, 'change', () => setTint(this.hexInput.value.trim()));
    this.on(this.hexInput, 'keydown', (ev) => {
      if ((ev as KeyboardEvent).key === 'Enter') setTint(this.hexInput.value.trim());
    });
    this.on(this.el.querySelector('input[type="color"]')!, 'input', (ev) => setTint((ev.target as HTMLInputElement).value));
    const presets = this.el.querySelector<HTMLElement & { selected: string[] }>('.presets')!;
    this.on(presets, 'change', () => {
      if (presets.selected[0]) setTint(presets.selected[0]);
    });
  }

  private render(layer: Layer) {
    const set = (k: keyof Layer, v: number | string) => {
      const el = this.fields.get(k)!;
      // Don't fight the user while they're typing in a field.
      if (el instanceof HTMLInputElement && document.activeElement === el) return;
      if (el.value !== v) el.value = v;
    };
    set('animation', layer.animation);
    set('opacity', layer.opacity);
    set('speed', layer.speed);
    set('x', layer.x);
    set('y', layer.y);
    set('width', layer.width);
    set('height', layer.height);
    this.fields.get('animate')!.checked = layer.animate;

    if (document.activeElement !== this.hexInput) this.hexInput.value = layer.tint.toUpperCase();
    this.swatch.style.background = layer.tint;
    (this.el.querySelector('input[type="color"]') as HTMLInputElement).value = layer.tint;
    const presets = this.el.querySelector<HTMLElement & { selected: string[] }>('.presets')!;
    presets.selected = SWATCHES.includes(layer.tint) ? [layer.tint] : [];
  }
}
