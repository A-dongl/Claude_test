# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the App

No build step required. Open `index.html` directly in a browser, or serve locally:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Architecture

Vanilla JS, no framework, no bundler. Three files do all the work:

- **`js/storage.js`** — `BucketStorage` singleton object. All reads/writes go through `localStorage` under the key `bucketList`. Each item: `{ id, title, completed, createdAt, completedAt }`. ID is `Date.now().toString()`.
- **`js/app.js`** — `BucketListApp` class instantiated as global `app`. Renders the entire list on every mutation by calling `this.render()`, which overwrites `#bucketListContainer` innerHTML. Action buttons in list items call `app.*` methods directly via inline `onclick`.
- **`css/styles.css`** — Custom CSS layered on top of Tailwind CSS (loaded via CDN). Tailwind utility classes are in `index.html`; `styles.css` handles animations, overrides, and anything Tailwind can't express inline.

## Key Conventions

- `BucketStorage` is loaded before `app.js` — always keep that script order in `index.html`.
- Inline event handlers (`onclick="app.handleToggle(...)"`) rely on the global `app` variable. New item-level interactions must follow this pattern or bind after render.
- HTML for each bucket item is built as a template string in `createBucketItemHTML()`. XSS is prevented via `escapeHtml()` (creates a temporary DOM node).
- Styling is split: structural/layout via Tailwind classes in HTML, visual overrides and animations in `styles.css`.
- Filter internal values (`'all'`, `'active'`, `'completed'`) differ from UI labels (전체/진행중/완료). The `data-filter` attribute on filter buttons maps to these values; `'active'` means incomplete items.
- `BucketStorage` has no in-memory cache — every method calls `this.load()` which reads from localStorage each time. Avoid calling multiple storage methods in a loop.
- The edit modal is toggled by adding/removing `hidden` and `flex` Tailwind classes on `#editModal` directly — there is no CSS animation class; the fade-in is defined in `styles.css` via `.modal-overlay`.
