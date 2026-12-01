# From HPG to the Games Industry

Slide deck for a university talk sharing my journey from studying Computer Science and High Performance Graphics (HPG) to working as a Graphics Programmer at Red Kite Games.

Built with [Slidev](https://sli.dev/) and [Three.js](https://threejs.org/), featuring a custom cyberpunk theme and interactive real-time 3D viewports directly inside the slides.

## Talk Overview

- **00 // Intro** – Who I am and my current role at Red Kite Games.
- **01 // Education** – Going from BSc Computer Science to a placement at Honeywell, discovering graphics in 3rd year, and switching to the MEng in High Performance Graphics.
- **02 // Role** – What day-to-day graphics programming actually looks like: rendering features, frame profiling (`16.6ms` / `33.3ms` budgets), and custom engine tooling.
- **03 // HPG** – Bridging the gap from OpenGL, C++, and MVP matrices in 3rd year to modern APIs (Vulkan), parallelism, and RenderDoc captures in 4th year.

## Features

- **Interactive 3D Viewports (`ShaderViewport.vue`)** – Embedded Three.js scenes (including a Cornell Box `.obj`/`.mtl` loader) with orbit controls, live switching between **Perspective** and **Orthographic** cameras, and **Shaded**, **Normals**, and **Wireframe** render modes.
- **Custom Layouts & Components** – Custom cyberpunk UI cards (`CyberCard`), media spotlights (`VideoSpotlight`, `ImageSpotlight`), stacked image reveals (`StackItem`), and inline audio playback (`AudioClipButton`).

## Running Locally

Install dependencies and start the Slidev dev server:

```bash
pnpm install
pnpm run dev
```

To build the presentation for static hosting:

```bash
pnpm run build
```

To export to PDF:

```bash
pnpm run export
```

## Tech Stack

- **Presentation Framework:** [Slidev](https://sli.dev/)
- **3D Rendering:** [Three.js](https://threejs.org/) (`OBJLoader`, `MTLLoader`, `OrbitControls`)
- **Styling & Motion:** Vue 3, UnoCSS
