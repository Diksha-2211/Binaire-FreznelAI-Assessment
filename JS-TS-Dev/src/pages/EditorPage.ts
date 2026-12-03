import { Component } from '../components/Component';
import { TitleBar } from '../components/Layout/TitleBar';
import { ToolRail, type RailItem } from '../components/Layout/ToolRail';
import { Stage } from '../components/Editor/Stage';
import { PropertiesPanel } from '../components/Editor/PropertiesPanel';
import { ShortcutsDialog } from '../components/Editor/ShortcutsDialog';
import { EditorController } from '../models/EditorController';
import { store } from '../models/state';
import { html } from '../utils/dom';
import { toast } from '../utils/feedback';
import type { Tool } from '../types';

const LEFT: RailItem[] = [
  { id: 'new', icon: 'sp-icon-add-circle', label: 'New project' },
  { id: 'open', icon: 'sp-icon-folder', label: 'Open project file' },
  { id: 'export', icon: 'sp-icon-export', label: 'Export project' },
  { id: 'image', icon: 'sp-icon-images', label: 'Replace layer image' },
  { id: 'play', icon: 'sp-icon-movie-camera', label: 'Play / pause', key: 'Space' },
];
const LEFT_BOTTOM: RailItem[] = [
  { id: 'undo', icon: 'sp-icon-history', label: 'Undo last change' },
  { id: 'shortcuts', icon: 'sp-icon-more', label: 'Shortcuts', key: '?' },
  { id: 'logout', icon: 'sp-icon-log-out', label: 'Sign out' },
];
const RIGHT: RailItem[] = [
  { id: 'color', icon: 'sp-icon-color-palette', label: 'Colour', tool: 'adjust', key: 'A' },
  { id: 'adjust', icon: 'sp-icon-properties', label: 'Move', tool: 'move', key: 'V' },
  { id: 'brush', icon: 'sp-icon-brush', label: 'Brush', tool: 'brush', key: 'B' },
  { id: 'sticker', icon: 'sp-icon-stamp', label: 'Stickers', tool: 'sticker', key: 'S' },
  { id: 'heal', icon: 'sp-icon-heal', label: 'Heal', tool: 'heal', key: 'J' },
  { id: 'shape', icon: 'sp-icon-shapes', label: 'Shapes', tool: 'shape', key: 'U' },
  { id: 'layers', icon: 'sp-icon-layers', label: 'Layers', tool: 'layers', key: 'L' },
  { id: 'text', icon: 'sp-icon-text-add', label: 'Text', tool: 'text', key: 'T' },
  { id: 'crop', icon: 'sp-icon-crop-rotate', label: 'Crop & rotate', tool: 'crop', key: 'C' },
];
const RIGHT_BOTTOM: RailItem[] = [{ id: 'panel', icon: 'sp-icon-rail-right', label: 'Toggle panel', key: '\\' }];

const SECTION_FOR: Partial<Record<Tool, string>> = {
  layers: 'layer-animation',
  move: 'transform',
  adjust: 'animate-properties',
};

const TOOL_KEYS: Record<string, Tool> = { a: 'adjust', v: 'move', b: 'brush', s: 'sticker', j: 'heal', u: 'shape', l: 'layers', t: 'text', c: 'crop' };

export class EditorPage extends Component {
  private editor = new EditorController();
  private stage: Stage;
  private dialog = new ShortcutsDialog();
  private filePicker: HTMLInputElement;
  private imagePicker: HTMLInputElement;

  constructor(private onLogout: () => void) {
    super(
      html(`
      <div class="editor flex h-full flex-col bg-ink-800">
        <div class="title-slot"></div>
        <div class="body flex min-h-0 flex-1"></div>
        <button type="button" class="handle group absolute bottom-0 left-1/2 z-10 flex h-4 w-24 -translate-x-1/2 items-end justify-center pb-[3px] outline-none" aria-label="Play or pause preview">
          <span class="h-[3px] w-9 rounded-full bg-accent transition-[width,background-color] duration-200 group-hover:w-14 group-active:bg-accent-fill group-focus-visible:w-14 group-focus-visible:ring-2 group-focus-visible:ring-accent/60"></span>
        </button>
        <input type="file" accept="application/json,.json" class="sr-only" tabindex="-1" aria-hidden="true" data-picker="file" />
        <input type="file" accept="image/*" class="sr-only" tabindex="-1" aria-hidden="true" data-picker="image" />
      </div>
    `),
    );

    const body = this.el.querySelector<HTMLElement>('.body')!;
    new TitleBar(this.editor, { onLogout: () => this.onLogout(), onInfo: () => this.dialog.toggle() }).mount(
      this.el.querySelector('.title-slot')!,
    );
    new ToolRail('left', LEFT, LEFT_BOTTOM, (id) => this.leftAction(id)).mount(body);
    this.stage = new Stage(this.editor).mount(body);
    new PropertiesPanel(this.editor).mount(body);
    new ToolRail('right', RIGHT, RIGHT_BOTTOM, (id) => this.rightAction(id)).mount(body);
    this.dialog.mount(this.el);

    this.filePicker = this.el.querySelector('[data-picker="file"]')!;
    this.imagePicker = this.el.querySelector('[data-picker="image"]')!;
    this.on(this.filePicker, 'change', () => {
      const f = this.filePicker.files?.[0];
      if (f) this.editor.importJson(f);
      this.filePicker.value = '';
    });
    this.on(this.imagePicker, 'change', () => {
      const f = this.imagePicker.files?.[0];
      if (f) this.stage.setImage(URL.createObjectURL(f));
      this.imagePicker.value = '';
    });
    this.on(this.el.querySelector('.handle')!, 'click', () => this.stage.togglePlay());
    this.on(document, 'keydown', (e) => this.shortcuts(e as KeyboardEvent));

    this.editor.open();
    this.own(() => this.editor.close());
  }

  private leftAction(id: string) {
    switch (id) {
      case 'new': return this.editor.reset();
      case 'open': return this.filePicker.click();
      case 'export': return this.editor.exportJson();
      case 'image': return this.imagePicker.click();
      case 'play': return this.stage.togglePlay();
      case 'undo': return this.editor.undo();
      case 'shortcuts': return this.dialog.toggle();
      case 'logout': return this.onLogout();
    }
  }

  private rightAction(id: string) {
    if (id === 'panel') return this.editor.togglePanel();
    const item = RIGHT.find((r) => r.id === id);
    if (!item?.tool) return;
    this.editor.setTool(item.tool);
    const section = SECTION_FOR[item.tool];
    if (section) {
      this.editor.togglePanel(true);
      // Hash anchor so the section gets :target styling; the router ignores non-route hashes.
      requestAnimationFrame(() => {
        location.hash = section;
        document.getElementById(section)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    } else {
      toast(`${item.label} tool selected`, 'neutral', 1500);
    }
  }

  private shortcuts(e: KeyboardEvent) {
    const target = e.target as HTMLElement;
    const typing = target.closest('input, textarea, sp-textfield, sp-picker, sp-slider, [contenteditable]');
    const mod = e.metaKey || e.ctrlKey;

    if (mod && e.key.toLowerCase() === 'z') {
      if (typing && target.tagName === 'INPUT') return;
      e.preventDefault();
      return e.shiftKey ? this.editor.redo() : this.editor.undo();
    }
    if (mod && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      return this.editor.redo();
    }
    if (typing || mod || e.altKey || this.dialog.el.open) return;

    if (e.key === ' ' && !target.closest('button, sp-action-button, sp-button, sp-switch')) {
      e.preventDefault();
      return this.stage.togglePlay();
    }
    if (e.key === '\\') return this.editor.togglePanel();
    if (e.key === '?') return this.dialog.toggle();
    const tool = TOOL_KEYS[e.key.toLowerCase()];
    if (tool && store.get().tool !== tool) this.editor.setTool(tool);
  }
}
