import './styles/index.css';
import './components/spectrum';
import { App } from './App';
import { store } from './models/state';

new App(document.getElementById('app')!).start();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => console.warn('SW registration failed', err));
  });
}

if (import.meta.env.DEV) {
  Object.assign(window, { __store: store });
}
