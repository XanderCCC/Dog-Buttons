# Talking Dog Buttons

A web app version of the recordable "talking" buttons dogs press to say words like *outside*, *food* and *play*. It works on a phone or tablet.

## What's here

- `index.html` is the whole app (layout, styles and code in one file).
- `sounds/` holds a short MP3 for each built-in word. `sounds/SOURCES.txt` says where they came from: a CC0 button click plus a text-to-speech voice.

## How it works

- Tap a button to play its sound. Buttons without a sound use the device's built-in voice.
- **Edit buttons** lets you add, rename, recolour, reorder and delete buttons, and pick your own sound file for any button.
- Buttons are saved on the device (IndexedDB). When the app runs as a Claude artifact, they're also backed up to the Claude account.

- `manifest.json`, the icons and `sw.js` let it install to a phone's home screen like an app and keep working offline.

## Using it

Live at **https://xanderccc.github.io/Dog-Buttons/** (GitHub Pages, from `main`).

On iPhone: open that link in Safari → Share → **Add to Home Screen**. On Android: Chrome menu → **Install app**.

When you change files, bump `VERSION` in `sw.js` so installed copies pick up the update.
