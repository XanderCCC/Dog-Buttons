# Talking Dog Buttons

A web app version of the recordable "talking" buttons dogs press to say words like *outside*, *food* and *play*. It works on a phone or tablet.

## What's here

- `index.html` is the whole app (layout, styles and code in one file).
- `sounds/` holds a short MP3 for each built-in word. `sounds/SOURCES.txt` says where they came from: a CC0 button click plus a text-to-speech voice.

## How it works

- Tap a button to play its sound. Buttons without a sound use the device's built-in voice.
- **Edit buttons** lets you add, rename, recolour, reorder and delete buttons, and pick your own sound file for any button.
- Buttons are saved on the device (IndexedDB). When the app runs as a Claude artifact, they're also backed up to the Claude account.

## Trying it

Open `index.html` in a browser, or turn on GitHub Pages for this repo (Settings → Pages → deploy from `main`) to get a link you can open on your phone.
