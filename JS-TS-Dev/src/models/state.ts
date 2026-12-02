import { Store } from './Store';
import type { AppState, Project } from '../types';

export const defaultProject = (): Project => ({
  id: 'untitled',
  name: 'Project Name',
  updatedAt: Date.now(),
  layer: {
    animation: 'fade',
    speed: 40,
    x: 0,
    y: 0,
    width: 1920,
    height: 1080,
    animate: true,
    opacity: 25,
    tint: '#e5482f',
  },
});

export const store = new Store<AppState>({
  route: 'login',
  authReady: false,
  user: null,
  connection: navigator.onLine ? 'online' : 'offline',
  sync: 'synced',
  pendingWrites: 0,
  tool: 'layers',
  project: defaultProject(),
  panelOpen: true,
});
