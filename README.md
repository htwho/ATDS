# Asteroid Thermal Dynamics Simulator (ATDS)

ATDS is an interactive browser-based visualization showing how sunlight can gradually change an asteroid's orbit or spin. It combines a Three.js animation with a synchronized asteroid close-up to explain the Yarkovsky and YORP effects.

> [!IMPORTANT]
> ATDS is a qualitative educational demonstration. It does not integrate physical equations, use calibrated units, or produce research-grade trajectory predictions.

## Live demo

[**htwho.github.io/ATDS/**](https://htwho.github.io/ATDS/)

## Features

- Compare long-term outward orbital drift from prograde spin with inward drift from retrograde spin.
- Follow the Yarkovsky cause-and-effect chain from thermal recoil to a change in semimajor axis.
- Distinguish instantaneous red **thermal recoil** from teal **long-term orbital drift**.
- Compare the orbital animation with a synchronized asteroid close-up showing the warmer afternoon side.
- Explore an exaggerated illustration of YORP-related changes to an irregular asteroid's spin state.
- Switch between light and dark themes; the selected theme is saved locally.
- Pause, resume, or restart the animation.
- Run directly from a static web server with no build step.
- Use a responsive, keyboard-accessible interface that stacks panels when the viewport is narrow.

## Using the simulator

1. Select **Yarkovsky** to examine orbital drift or **YORP** to examine spin-state changes.
2. In Yarkovsky mode, choose **Prograde** or **Retrograde** rotation.
3. Read the **Current result** chain, then compare the central animation with the **Asteroid close-up**.
4. Use **Pause / Resume** and **Restart** inside the animation panel as needed.

In Yarkovsky mode:

- **Gold** indicates sunlight and the heated surface.
- **Red** indicates the instantaneous thermal-recoil direction.
- **Teal** indicates accumulated, long-term orbital evolution rather than another force.
- **Gray** indicates the initial reference orbit.

## Run locally

Clone the repository, start a static server in the project directory, and open <http://localhost:8000>:

```bash
python3 -m http.server 8000
```

Opening `index.html` directly may also work, but a local server more closely matches static hosting and avoids browser restrictions associated with `file://` URLs.

The visualization downloads Three.js r128 from cdnjs and its editorial web fonts from Google Fonts at runtime, so the first load requires a network connection. Local serif and system-sans fallbacks keep the interface usable if the font service is unavailable.

## Project structure

```text
ATDS/
├── .github/workflows/check.yml  # Automated syntax and repository checks
├── assets/styles/main.css       # Layout, components, and responsive styling
├── src/
│   ├── main.js                  # UI state and event handling
│   ├── scene.js                 # Three.js scene and animation lifecycle
│   └── theme.js                 # Light/dark theme state and persistence
├── index.html                   # Application entry point
├── LICENSE
└── README.md
```

## Model scope

The current motion is intentionally illustrative:

- Orbital drift is represented by a small, time-based change in visual radius.
- The YORP mode exaggerates multi-axis rotation and periodic radial variation.
- Distances, rates, forces, and times are not expressed in physical units.
- The red thermal-recoil arrow communicates a qualitative instantaneous direction rather than a calculated force magnitude.
- The teal orbital-drift indicator starts at the initial orbit and shows the direction of accumulated semimajor-axis evolution; it is not an additional force vector.
- The close-up diagram is a conceptual teaching view and is not a surface-temperature calculation.

This separation is deliberate: UI and rendering can be refined independently, while a future physical model can be introduced as a dedicated module with documented equations, parameters, units, and tests.

## Development

The project currently uses plain HTML, CSS, and JavaScript. Before committing, run the same dependency-free syntax checks used by CI:

```bash
npm test
```

Useful extension points include:

- `src/main.js` for controls and application state.
- `src/scene.js` for rendering and animation lifecycle.
- `src/theme.js` for theme switching and local persistence.
- `assets/styles/main.css` for centralized design tokens, component styling, and responsive breakpoints.
- A future `src/physics.js` for testable physical calculations.

Please keep user-facing behavior accessible by keyboard, preserve `prefers-reduced-motion` support, and document whether new visual behavior is qualitative or physically calculated.

## Roadmap

- Add a repository screenshot.
- Move Three.js to a locally managed or package-locked dependency.
- Introduce a unit-aware physical model and automated numerical tests.
- Add browser smoke tests for controls and WebGL startup.
- Display orbital parameters and model assumptions in the interface.

## License

See [LICENSE](./LICENSE).
