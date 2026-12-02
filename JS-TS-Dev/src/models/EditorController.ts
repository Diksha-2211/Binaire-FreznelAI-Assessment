import { store, defaultProject } from './state';
import { History } from './History';
import { ProjectApi } from '../api/ProjectApi';
import { debounce } from '../utils/dom';
import { announce, toast } from '../utils/feedback';
import type { Layer, Project, Tool } from '../types';

// All edits go through here so undo/redo and saving stay in one place.
export class EditorController {
  readonly history = new History<Project>();
  private api = new ProjectApi();
  private persist = debounce(() => this.saveNow(), 600);

  open(): void {
    const user = store.get().user;
    if (user) this.api.open(user.uid);
  }

  close(): void {
    this.api.close();
    this.history.clear();
  }

  updateLayer(patch: Partial<Layer>): void {
    const project = store.get().project;
    const changed = (Object.keys(patch) as (keyof Layer)[]).some((k) => project.layer[k] !== patch[k]);
    if (!changed) return;
    this.history.record(project);
    this.commit({ ...project, layer: { ...project.layer, ...patch } });
  }

  rename(name: string): void {
    const project = store.get().project;
    const clean = name.trim().slice(0, 60) || 'Untitled';
    if (clean === project.name) return;
    this.history.record(project);
    this.commit({ ...project, name: clean });
  }

  undo(): void {
    const prev = this.history.undo(store.get().project);
    if (!prev) return;
    this.commit(prev);
    announce('Undone');
  }

  redo(): void {
    const next = this.history.redo(store.get().project);
    if (!next) return;
    this.commit(next);
    announce('Redone');
  }

  reset(): void {
    const project = store.get().project;
    this.history.record(project);
    this.commit({ ...defaultProject(), id: project.id, name: project.name });
    toast('Layer reset to defaults', 'info', 2500);
  }

  setTool(tool: Tool): void {
    store.set({ tool });
  }

  togglePanel(force?: boolean): void {
    store.set((s) => ({ panelOpen: force ?? !s.panelOpen }));
  }

  exportJson(): void {
    const { project } = store.get();
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${project.name.replace(/[^\w-]+/g, '-').toLowerCase() || 'project'}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async importJson(file: File): Promise<void> {
    try {
      const data = JSON.parse(await file.text()) as Partial<Project>;
      if (!data.layer) throw new Error('bad file');
      const project = store.get().project;
      this.history.record(project);
      this.commit({
        ...project,
        name: data.name ?? project.name,
        layer: { ...defaultProject().layer, ...data.layer },
      });
      toast(`Opened “${file.name}”`, 'positive', 2500);
    } catch {
      toast('That file isn’t a JIVE project.', 'negative');
    }
  }

  private commit(project: Project): void {
    store.set({ project: { ...project, updatedAt: Date.now() } });
    this.persist();
  }

  private saveNow(): void {
    const { user, project } = store.get();
    if (user) this.api.save(user.uid, project);
  }
}
