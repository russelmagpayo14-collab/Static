# WebOS

A lightweight Linux-inspired desktop environment that runs in your browser.

## Run locally

Open `index.html` in a modern browser.

## Features

- Desktop shell with top bar, dock, app launcher, and movable/resizable windows
- Files app backed by a browser-persistent virtual filesystem
- Terminal with Linux-inspired commands such as `help`, `ls`, `cd`, `cat`, `mkdir`, `touch`, `pwd`, and `tree`
- Text editor with save support
- Settings, system monitor, and About app

## Important

WebOS is a browser simulation, not a Linux distribution or real Linux kernel. Linux-like paths such as `/proc`, `/sys`, `/dev`, `/etc`, `/home`, `/usr`, and `/var` are virtual paths. It cannot access your device's real filesystem or run native Linux programs.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save. GitHub Pages will provide the public website URL after deployment.
