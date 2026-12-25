# WebOS 0.10

WebOS is an Ubuntu/GNOME-inspired desktop environment that runs in a modern browser. Version 0.10 continues the modular HTML, CSS, and JavaScript architecture and preserves the existing desktop applications and browser-stored virtual filesystem.

## Run locally

Open `index.html` in a modern browser, or serve the repository with any static web server.

## Project structure

```text
.
├── index.html
├── css/
│   └── desktop.css
└── js/
    ├── filesystem.js
    ├── window-manager.js
    ├── apps.js
    └── desktop.js
```

## Included features

- Ubuntu-inspired desktop wallpaper, top panel, dock, Activities overview, and application grid
- Movable, resizable, minimizable, and maximizable application windows
- Virtual Files app with home folders and persistent browser storage
- Terminal with a simulated Linux-style shell and filesystem commands
- Text editor with Save and Save As
- Settings sections for appearance, display, network, users, and About
- System Monitor with simulated session metrics
- Calculator, Calendar, Web Browser, and App Center
- Lock screen, quick system menu, and keyboard shortcuts
- Files open on double-click, avoiding accidental launches during single-click selection

## Keyboard shortcuts

- Ctrl / Command + Space: open Activities / app overview
- Escape: close the open overview or system menu
- F1: open About WebOS

## v0.10 development milestones

The release roadmap is being completed in this order while retaining existing features:

1. Version alignment, code audit, and regression fixes
2. GNOME-style Activities overview and workspace support
3. Files improvements: operations, Trash, and file properties
4. More capable simulated Linux shell
5. Functional desktop Settings
6. Notifications, session controls, and power behavior
7. Architecture and feasibility work for an isolated Linux environment

Milestones that require a backend or isolated execution service are not represented as working features in this static release.

## Important limitations

WebOS is a browser-based desktop simulation, **not Ubuntu and not a real Linux distribution**. Its filesystem is virtual and stored in browser local storage. Terminal commands are implemented in JavaScript and do not execute native Linux binaries. System resource values are simulated. The Web Browser app may not display sites that block iframe embedding.

A real-Linux environment requires a securely isolated server-side container and a backend service.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save and wait for GitHub Pages to finish deploying.
