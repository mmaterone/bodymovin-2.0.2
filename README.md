# Bodymovin 2.0.2

Bodymovin 2.0.2 is an Adobe After Effects CEP extension for importing Lottie animations into After Effects projects.

This build focuses on Lottie import workflows and includes gradient support, which was not available in earlier versions of this importer.

## Features

- Import Lottie JSON animations into After Effects.
- Preserve shape layers, fills, strokes, masks, transforms, and keyframes where supported by the importer.
- Import gradient fills and gradient strokes from Lottie files.
- Use the bundled Bodymovin/Lottie tooling from an AE panel.

## Installation

Copy this folder to your Adobe CEP extensions directory:

```text
~/Library/Application Support/Adobe/CEP/extensions/bodymovin-2.0.2
```

Then open After Effects and launch the panel from:

```text
Window > Extensions > Bodymovin 2.0.2
```

If unsigned CEP extensions are disabled on your machine, enable debug mode for CEP extensions before launching After Effects.

## Development Notes

Server dependencies live in `server/package.json`. Install them locally when needed:

```bash
cd server
npm install
```

The `server/node_modules` directory and generated source maps are intentionally ignored in git.
