import { doc, onSnapshot, setDoc, onSnapshotsInSync, type Unsubscribe } from 'firebase/firestore';
import { db } from '../auth/firebase';
import { store, defaultProject } from '../models/state';
import type { Project } from '../types';

// Firestore's persistent cache does the offline work: writes land in IndexedDB
// immediately and are replayed to the server once the connection comes back.
export class ProjectApi {
  private unsubs: Unsubscribe[] = [];
  private pending = 0;

  open(uid: string, projectId = 'default'): void {
    this.close();
    const ref = doc(db, 'users', uid, 'projects', projectId);

    this.unsubs.push(
      onSnapshot(ref, { includeMetadataChanges: true }, (snap) => {
        const hasPending = snap.metadata.hasPendingWrites;
        if (snap.exists() && !hasPending) {
          const data = snap.data() as Project;
          store.set({ project: { ...defaultProject(), ...data, layer: { ...defaultProject().layer, ...data.layer } } });
        }
        store.set({ sync: hasPending ? 'pending' : 'synced' });
      }),
      onSnapshotsInSync(db, () => {
        if (this.pending === 0) store.set({ sync: 'synced', pendingWrites: 0 });
      }),
    );
  }

  async save(uid: string, project: Project): Promise<void> {
    const ref = doc(db, 'users', uid, 'projects', project.id === 'untitled' ? 'default' : project.id);
    this.pending++;
    store.set({ sync: 'pending', pendingWrites: this.pending });
    try {
      // Resolves only after the server acks, which can be much later when offline.
      await setDoc(ref, { ...project, id: ref.id, updatedAt: Date.now() });
    } catch (err) {
      console.error('save failed', err);
      store.set({ sync: 'error' });
    } finally {
      this.pending = Math.max(0, this.pending - 1);
      store.set({ pendingWrites: this.pending });
    }
  }

  close(): void {
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
  }
}
