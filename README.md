# WebOS

WebOS is an Ubuntu/GNOME-inspired desktop environment that runs in a modern browser. The project is organized into separate HTML, CSS, and JavaScript modules and is suitable for static hosting.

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

## Included desktop features

- Ubuntu-inspired wallpaper, top panel, dock, Activities overview, and application grid
- Movable, resizable, minimizable, and maximizable application windows
- Virtual Files app with home folders and persistent browser storage
- Terminal with a simulated Linux-style shell and filesystem commands
- Text editor with save and Save As
- Settings sections for appearance, display, network, users, and About
- System Monitor with simulated session metrics
- Calculator, Calendar, Web Browser, and App Center
- Lock screen, quick system menu, and keyboard shortcuts

## Keyboard shortcuts

- Ctrl / Command + Space: open Activities / app overview
- Escape: close the open overview or system menu
- F1: open About WebOS

## Important limitations

WebOS is a browser-based desktop simulation, **not Ubuntu and not a real Linux distribution**. Its filesystem is virtual and stored in the browser's local storage. Terminal commands are implemented in JavaScript and do not execute native Linux binaries. System resource values are simulated. The Web Browser app may not display sites that block iframe embedding.

A future real-Linux mode would require a securely isolated server-side container and a backend service.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save and wait for GitHub Pages to finish deploying.
