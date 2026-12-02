export type Route = 'login' | 'signup' | 'editor';

export type ConnectionState = 'online' | 'offline' | 'checking';

export type SyncState = 'synced' | 'pending' | 'error';

export interface User {
  uid: string;
  email: string | null;
  name: string | null;
}

export type LayerAnimation = 'none' | 'fade' | 'slide' | 'zoom' | 'spin' | 'pulse';

export interface Layer {
  animation: LayerAnimation;
  speed: number;
  x: number;
  y: number;
  width: number;
  height: number;
  animate: boolean;
  opacity: number;
  tint: string;
}

export interface Project {
  id: string;
  name: string;
  layer: Layer;
  updatedAt: number;
}

export type Tool = 'move' | 'adjust' | 'brush' | 'sticker' | 'heal' | 'shape' | 'layers' | 'text' | 'crop';

export interface AppState {
  route: Route;
  authReady: boolean;
  user: User | null;
  connection: ConnectionState;
  sync: SyncState;
  pendingWrites: number;
  tool: Tool;
  project: Project;
  panelOpen: boolean;
}
