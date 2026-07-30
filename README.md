# STEP 3D Viewer

> 🌐 Browser-based 3D STEP/STP CAD model viewer powered by Three.js and OCCT (Open CASCADE Technology). View STEP files directly in your browser — no installation required.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-green.svg)](https://threejs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-purple.svg)](https://vitejs.dev/)

[🇨🇳 中文文档](README.zh-CN.md)

---

## ✨ Features

- 🔍 **Online STEP/STP Viewer** — Upload and render `.step` / `.stp` CAD files directly in the browser
- ⚡ **Web Worker Parsing** — STEP file parsing runs in a Web Worker to keep the UI responsive
- 🎨 **High-quality Rendering** — Powered by Three.js with Phong materials, edge lines, and multi-directional lighting
- 🖱️ **Interactive Controls** — Orbit, pan, and zoom with OrbitControls (damping enabled for smooth feel)
- 📐 **Auto Camera Fit** — Automatically scales and positions the camera to fit the model in view
- 🏗️ **OCCT Engine** — Uses Open CASCADE Technology (OCCT) via `occt-import-js` for accurate STEP geometry parsing
- 🎭 **Face Color Support** — Preserves per-face colors from STEP B-Rep data
- 📦 **Zero Server Dependencies** — Everything runs client-side; no backend needed for file processing
- 📱 **Responsive Design** — Adapts to window resize automatically

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/step-3d-viewer.git
cd step-3d-viewer

# Install dependencies
pnpm install
```

### Development

```bash
pnpm dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
pnpm build
pnpm preview
```

## 📖 Usage

1. Click the file input area on the page
2. Select a `.step` or `.stp` file from your computer
3. Wait for the model to parse and render (large files may take a few seconds)
4. Use your mouse to interact with the 3D model:
   - **Left click + drag** — Rotate / orbit
   - **Right click + drag** — Pan
   - **Scroll wheel** — Zoom in/out

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Three.js](https://threejs.org/) | 3D rendering engine |
| [occt-import-js](https://github.com/kovacbv/occt-import-js) | STEP file parser (OCCT WASM port) |
| [Ant Design 5](https://ant.design/) | UI components (icons) |
| [Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) | Background file parsing |

## 📁 Project Structure

```
preview3DModel/
├── plugins/js/
│   └── occt/                    # OCCT WASM module for STEP parsing
│       ├── occt-import-js.js
│       ├── occt-import-js.wasm
│       └── occt-import-js.d.ts
├── src/
│   ├── App.tsx                  # Main application component
│   ├── config.tsx               # Mesh building logic (BuildMesh)
│   ├── myWorker.ts              # Web Worker for STEP file parsing
│   ├── type.ts                  # TypeScript type definitions
│   ├── main.tsx                 # React entry point
│   └── App.module.less          # Styles
├── testFiles/                   # Sample STEP files for testing
├── public/                      # Static assets
├── index.html                   # HTML entry
├── vite.config.ts               # Vite configuration
└── package.json
```

## 🔑 Key Implementation Details

### STEP Parsing Pipeline

1. User selects a `.stp` / `.step` file via `<input type="file">`
2. File is read as a Blob and passed to a Web Worker
3. Inside the worker, `occt-import-js` (WASM-compiled OCCT) parses the STEP file into a mesh structure
4. The parsed geometry is sent back to the main thread
5. Three.js `BufferGeometry` is constructed from the parsed vertex/index/normal data
6. B-Rep face colors are preserved via `geometry.addGroup()` and multi-material meshes
7. Edge lines are generated using `EdgesGeometry` for technical drawing look
8. Camera auto-fits the model bounding box for optimal viewing

### Why Web Workers?

STEP files can be large (tens of MB). Parsing on the main thread would block the UI and cause freezing. By offloading parsing to a Web Worker, the interface remains responsive during file processing.

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## 📬 Related

- [occt-import-js](https://github.com/kovacbv/occt-import-js) — The WASM OCCT importer used in this project
- [Three.js](https://threejs.org/) — JavaScript 3D library
- [Open CASCADE Technology](https://www.opencascade.com/) — The underlying CAD kernel

---

**Keywords**: step viewer, stp viewer, cad viewer, 3d cad viewer, step file viewer online, stp file viewer, threejs step viewer, occt step viewer, open cascade javascript, browser cad viewer, webgl cad, step parser javascript, online 3d model viewer, react 3d viewer, step to threejs
