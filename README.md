# Interactive 3D Rotating Box

> An interactive 3D scene built with **Three.js**, **React 19**, and **TypeScript** — bundled with **Vite 8**.

---

## ✨ Features

- 🎲 **Interactive 3D rotating box** — click it to cycle through a curated color palette with a satisfying "pop" scale animation
- 🖱️ **Orbit controls** — drag to rotate the camera freely around the scene with damped inertia
- 🔭 **Raycasting pick system** — precise GPU-level hit detection against the box mesh
- 📊 **Live HUD overlay** — real-time click counter and last pointer coordinates
- 💡 **Multi-light rig** — ambient + key + accent + fill lights, all with soft shadow maps
- ⚡ **Code-split Three.js bundle** — the heavy WebGL chunk is loaded lazily via `React.lazy` + `Suspense`, keeping the initial page load fast
- 🧹 **Proper WebGL teardown** — geometries, materials, textures and the renderer are all disposed on unmount, preventing GPU memory leaks
- 📐 **Responsive canvas** — a `ResizeObserver` keeps the renderer and camera in sync with the container size
- 🌗 **Light/dark global CSS** — `prefers-color-scheme` media query built in

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 19 + TypeScript 6 |
| 3D engine | Three.js 0.185 |
| Bundler | Vite 8 |
| Linter | Oxlint (React & TypeScript plugins) |
| Node requirement | ≥ 24 (pinned in `.nvmrc`) |

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/sharifme04/-Interactive-3D-rotating-box.git
cd -Interactive-3D-rotating-box

# 2. Use the pinned Node version (requires nvm)
nvm use

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check with `tsc`, then build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the whole codebase |

---

## 📁 Project Structure

```
interactive-3d-rotating-box/
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite + React plugin config
├── .oxlintrc.json                  # Oxlint rules (React + TypeScript plugins)
├── .nvmrc                          # Pinned Node version
└── src/
    ├── main.tsx                    # React root mount (StrictMode)
    ├── App.tsx                     # Root component — lazy-loads the 3D Scene
    ├── index.css                   # Global design tokens (light/dark theme)
    ├── components/
    │   └── Scene/
    │       ├── Scene.tsx           # Full-viewport canvas + HUD composition
    │       ├── SceneHud.tsx        # Overlay: click counter, coords & hints
    │       └── Scene.module.css    # Scoped CSS for the scene components
    ├── hooks/
    │   └── useSceneExperience.ts   # React bridge: mounts/disposes SceneExperience
    └── three/
        ├── SceneExperience.ts          # Core Three.js class (framework-agnostic)
        ├── sceneConfig.ts              # Central tuning constants (colors, speeds…)
        ├── disposeObject.ts            # Recursive GPU resource cleanup utility
        └── factories/
            ├── createCamera.ts         # Perspective camera builder
            ├── createInteractiveBox.ts # Shadow-casting box mesh builder
            ├── createLights.ts         # 4-light rig builder
            └── createRenderer.ts       # WebGL renderer builder (HiDPI-aware)
```

---

## 🏗️ Architecture

The project deliberately separates the Three.js engine from the React view layer:

1. **`SceneExperience`** — a plain TypeScript class that owns the full Three.js lifecycle (setup → render loop → interaction → teardown). Framework-agnostic; testable without React.

2. **`useSceneExperience` hook** — the thin React bridge. Mounts `SceneExperience` into a DOM ref, wires the pick listener to React state, and disposes everything in the `useEffect` cleanup — correctly handling React 19 StrictMode's double-mount cycle in development.

3. **`Scene` + `SceneHud` components** — presentational layer only. `Scene` owns the container ref; `SceneHud` is a pure, prop-driven display component.

4. **`factories/`** — each Three.js object is built in its own focused factory function, keeping the `SceneExperience` constructor clean and readable.

5. **`sceneConfig.ts`** — all magic numbers (rotation speeds, colors, pulse timing, pixel ratio cap) live in one file — easy to discover and tune without touching engine logic.

---

## ⚙️ Configuration Reference

All visual parameters live in [`src/three/sceneConfig.ts`](./src/three/sceneConfig.ts):

| Constant | Default | Purpose |
|---|---|---|
| `SCENE_BACKGROUND_COLOR` | `0x1a1a2e` | Deep navy background |
| `BOX_ROTATION_SPEED` | `{x:0.3, y:0.6, z:0.18}` | Radians/sec per axis (delta-time based) |
| `PICK_COLORS` | 5-colour palette | Colours cycled on each click |
| `PULSE_DURATION_SECONDS` | `0.2` | Click "pop" animation length |
| `PULSE_SCALE` | `0.2` | Peak scale overshoot on click |
| `MAX_PIXEL_RATIO` | `2` | Caps HiDPI rendering cost |

---

## 🤝 Contributing

Pull requests are welcome. Please run `npm run lint` and `npm run build` before submitting.

---

## 📄 License

MIT
