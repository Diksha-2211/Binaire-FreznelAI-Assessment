// Snapshot-based undo/redo. Rapid edits (slider drags, typing) inside `mergeWindow`
// collapse into one step so undo doesn't walk back one pixel at a time.
export class History<T> {
  private past: T[] = [];
  private future: T[] = [];
  private lastPush = 0;

  constructor(private limit = 100, private mergeWindow = 400) {}

  record(snapshot: T): void {
    const now = Date.now();
    if (now - this.lastPush > this.mergeWindow) {
      this.past.push(structuredClone(snapshot));
      if (this.past.length > this.limit) this.past.shift();
    }
    this.lastPush = now;
    this.future = [];
  }

  undo(current: T): T | null {
    const prev = this.past.pop();
    if (!prev) return null;
    this.future.push(structuredClone(current));
    this.lastPush = 0;
    return prev;
  }

  redo(current: T): T | null {
    const next = this.future.pop();
    if (!next) return null;
    this.past.push(structuredClone(current));
    this.lastPush = 0;
    return next;
  }

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  get canRedo(): boolean {
    return this.future.length > 0;
  }

  clear(): void {
    this.past = [];
    this.future = [];
  }
}
