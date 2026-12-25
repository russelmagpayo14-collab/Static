# WebOS 0.10

WebOS is an Ubuntu/GNOME-inspired desktop environment that runs in a modern browser. Version 0.10 keeps the modular HTML, CSS, and JavaScript architecture while expanding the desktop shell, virtual filesystem, simulated terminal, settings, and session controls.

## Run locally

Open `index.html` in a modern browser, or serve the repository with any static web server.

## Project structure

```text
.
├── index.html
├── css/
│   └── desktop.css
├── js/
│   ├── filesystem.js
│   ├── window-manager.js
│   ├── apps.js
│   └── desktop.js
├── docs/
│   └── linux-runtime.md
├── tests/
│   └── filesystem.test.mjs
└── .github/
    └── workflows/
        └── validate.yml
```

## Validation

With Node.js 22 or newer, run the JavaScript syntax checks and virtual filesystem regression tests:

```sh
for file in js/*.js; do node --check "$file"; done
node --test tests/*.test.mjs
```

GitHub Actions runs the same checks on pushes and pull requests. These automated checks do not replace a manual browser smoke test; test the desktop interactions on both desktop and mobile browsers before public deployment.

## Desktop features

- Ubuntu-inspired wallpaper, top panel, dock, Activities overview, app and file search, and four virtual workspaces
- Movable, resizable, minimizable, and maximizable application windows
- Files app with single-click selection, double-click open, create, rename, copy, move, properties, and Move to Trash
- Persistent Trash with restore and empty actions
- Browser-stored virtual filesystem with existing `webos.v2` storage preserved for upgrade compatibility
- Expanded simulated terminal with quoted paths, history, file operations, search, text utilities, and file information commands
- Text editor with Save and Save As
- Functional Personalization, Display, Network, and Users settings
- System Monitor with simulated session metrics
- Calculator, Calendar, Web Browser, and App Center
- Notification center, lock screen, restart, and power-off / power-on session controls
- Keyboard shortcuts

## Keyboard shortcuts

- Ctrl / Command + Space: open Activities / app overview
- Escape: close the open overview or system menu
- F1: open About WebOS

## v0.10 milestone progress

| Milestone | Status |
|---|---|
| Version alignment, code audit, and regression fixes | Completed |
| GNOME-style Activities overview and virtual workspaces | Implemented |
| Files operations, Trash, and file properties | Implemented |
| Expanded simulated Linux shell | Implemented |
| Functional desktop Settings | Implemented |
| Notifications and session controls | Implemented |
| Secure isolated Linux runtime architecture | Documented; backend not deployed |

## Important limitations

WebOS is a browser-based desktop simulation, **not Ubuntu and not a real Linux distribution**. Its filesystem is virtual and stored in browser local storage. Terminal commands are implemented in JavaScript and do not execute native Linux binaries. System resource values are simulated. The Web Browser app may not display sites that block iframe embedding.

A real Linux shell requires a separate, securely isolated container or microVM service, authenticated terminal streaming, resource quotas, and session cleanup. See [docs/linux-runtime.md](docs/linux-runtime.md). Do not expose arbitrary host-shell execution from a static site.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save and wait for GitHub Pages to finish deploying.
