# JIVE Video Tool

Desktop-style layer animation editor built for the Binaire / Freznel AI JavaScript assessment.

**Live:** https://jive-video.web.app

Stack: TypeScript (no framework), Tailwind CSS v4, Adobe Spectrum Web Components, GSAP, Firebase Auth + Firestore, Vite.

## Running it

```bash
cd JS-TS-Dev
cp .env.example .env      # fill in the Firebase web config
npm install
npm run dev               # http://localhost:5173
npm run build             # type-check + production build into dist/
```

Deploy: `npx firebase-tools deploy --only hosting,firestore:rules`

## What's in it

- **Sign up / log in** with email + password or Google (Firebase Auth only). Session is persisted in IndexedDB so a returning user gets straight into the editor even offline.
- **Editor** - title bar with editable project name, left project rail, canvas, properties panel, right tool rail.
  - Layer can be dragged on the canvas (snaps to edges and centre), nudged with arrow keys, or positioned from the X / Y / W / H fields. The X/Y/W/H letters can be dragged sideways to scrub values.
  - Animation presets (fade, slide, Ken Burns zoom, spin, pulse) run on a GSAP timeline; speed, play/pause, tint colour and opacity are all live.
  - Undo / redo (`⌘Z` / `⇧⌘Z`), keyboard shortcuts (`?` shows the list), export / import project as JSON, replace the layer image.
- **Offline** - see below.
- **Screen transitions** - GSAP timelines between auth and editor, staggered panel entrance, CSS keyframes for toasts, the status dot pulse and skeletons.

## Offline and connection status

The brief says the app gets switched on and offline at random and must keep full API access, so:

- `public/sw.js` caches the app shell and the hashed build assets, so the app loads with no network.
- Firestore runs with `persistentLocalCache` (IndexedDB). Every edit is written locally first and Firestore replays it to the server when the connection returns. Reads come from the cache while offline. This is what gives "full API access" offline - the app code doesn't have to know whether it's online.
- `NetworkMonitor` listens to `online` / `offline` events **and** pings `/ping.txt` every 15s, because `navigator.onLine` only tells you there's a network interface, not that the internet actually works.
- The status pill in the title bar shows **Online / Offline / Reconnecting**, and its tooltip shows how many changes are waiting to sync. A toast appears when the state changes and a screen-reader announcement is made through an `aria-live` region.
- Signing in needs a connection (Firebase requires it), so the login screen shows an offline notice instead of failing silently.

To test: DevTools → Network → Offline, keep editing, go back online and watch the pending count drop to zero.

## How state is managed in vanilla JS

There's one `Store<AppState>` class (`src/models/Store.ts`) - a small observable store:

- `get()` returns the current state, `set(patch)` merges a patch immutably and notifies subscribers.
- `select(pick, fn)` subscribes to just one slice and only fires when that slice changes (`Object.is`), so e.g. the status pill doesn't re-render when the layer moves.
- Components extend a `Component` base class that tracks subscriptions and listeners and removes them in `destroy()`, so navigating between screens doesn't leak listeners.

Edits never touch the store directly from the UI. They go through `EditorController`, which records a snapshot in `History` (undo/redo, with rapid slider drags merged into one step), updates the store, and debounces a save through `ProjectApi` to Firestore. Data flows one way: **UI event → controller → store → components re-render.**

Other classes: `Router` (hash routes + auth guard), `AuthService`, `NetworkMonitor`, `ProjectApi`, `Stage`, `PropertiesPanel`, `ToolRail`, `TitleBar`, `StatusIndicator`.

## Accessibility and contrast

- **Contrast:** every text colour was checked against its background. Body text `#e8e8e8` on the `#2c2c2c` panel is 11.4:1, secondary grey `#999999` on the panel is 4.9:1 (I started with `#8a8a8a` but it was only 4.05:1, so I lightened it), accent orange text `#e8873a` is 6.25:1 on the canvas and 5.3:1 on the panel. The brand orange was too light to carry white text on the primary button, so the button fill is a darker `#b65f1d` (4.52:1 with white) and the lighter orange is only used for text and icons.
- **Keyboard:** everything is reachable by keyboard. Tool rails use a roving tabindex (one tab stop, arrow keys inside), there's a skip link, the canvas layer is focusable and moves with arrow keys, and the shortcuts dialog is a native `<dialog>` so focus is trapped and Esc closes it.
- **Focus:** a visible 2px orange `:focus-visible` ring everywhere, but no ring on mouse click. Panel sections highlight their heading with `:focus-within`.
- **Screen readers:** real buttons and labels (Spectrum components handle their own ARIA), `aria-pressed` on tools, `aria-keyshortcuts`, `role="alert"` on form errors, and a polite live region for connection changes and undo/redo.
- **Motion:** `prefers-reduced-motion` turns screen transitions into a short fade and stops the layer animation loop.

## Interaction states

All interactive elements have click, `:hover`, `:active`, `:focus`, `:focus-visible` and `:focus-within` styles. `:target` is used on the panel sections - linking to `#transform`, `#layer-animation` or `#animate-properties` flashes that section.

## Folder structure

```
src/
  api/          ProjectApi - Firestore reads/writes
  auth/         firebase init, AuthService
  components/   Component base, Layout (title bar, rails, status), Editor (stage, panel, dialog)
  models/       Store, state, History, EditorController
  offline/      NetworkMonitor
  pages/        AuthPage, EditorPage
  styles/       Tailwind entry + theme tokens
  types/        shared types
  utils/        Router, Transitions, DOM helpers, toast/announce
public/         sw.js, manifest, images
```
