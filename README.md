
# ATDS — Asteroid Thermal Dynamics Simulator

**ATDS (Asteroid Thermal Dynamics Simulator)** is an interactive web-based 3D visualization tool designed to demonstrate how **thermal effects**, specifically the **Yarkovsky effect** and **YORP effect**, influence the **orbital and rotational evolution of asteroids**.

This project is intended for **planetary science education, outreach, and research demonstrations**, providing an intuitive bridge between thermal physics and long-term asteroid dynamics.



## 🌌 Key Features

- **Interactive 3D visualization**
  - Sun–asteroid system rendered with Three.js
  - Elliptical orbit representation
  - Real-time animation of asteroid rotation

- **Thermal physics visualization**
  - Surface temperature pattern with **thermal phase lag**
  - Visual representation of delayed thermal re-emission
  - Adjustable thermal parameter (Θ), albedo, and emissivity

- **Yarkovsky effect (orbital drift)**
  - Parameterized semi-major axis drift \( da/dt \)
  - Correct sign reversal for **prograde vs. retrograde rotation**
  - Clear scaling with asteroid size

- **YORP effect (spin evolution)**
  - Time evolution of rotation period
  - User-controlled effective YORP coefficient
  - Coupled with thermal and size parameters

- **Educational controls**
  - Preset asteroid cases (main-belt, small asteroid, NEO)
  - Real-time numerical readouts
  - Toggleable force/torque vectors for teaching


## 🧠 Scientific Background

### Yarkovsky Effect
The Yarkovsky effect arises from **anisotropic thermal re-radiation** of absorbed solar energy.  
For rotating small bodies, this leads to a tiny but cumulative force along the orbital direction, causing gradual orbital migration over Myr timescales.

### YORP Effect
The YORP (Yarkovsky–O'Keefe–Radzievskii–Paddack) effect describes how asymmetric thermal emission and reflection produce a net **torque**, modifying an asteroid’s rotation rate and spin-axis orientation.

ATDS implements **simplified, physically consistent toy models** to visualize these effects clearly without heavy numerical integration.


## 🛠 Tech Stack

- **Framework:** Vite + React + TypeScript
- **3D Engine:** Three.js via React Three Fiber
- **Helpers:** @react-three/drei
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Deployment:** GitHub Pages (via GitHub Actions)


## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm

### Installation

```bash
git clone https://github.com/<your-username>/atds.git
cd atds
npm install
````

### Run Locally

```bash
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

## 🌍 Deployment (GitHub Pages)

ATDS is configured for **automatic deployment** using GitHub Actions.

1. Ensure `vite.config.ts` contains:

   ```ts
   base: "/atds/"
   ```

2. Push to the `main` branch.

3. Enable **GitHub Pages → Source: GitHub Actions** in repository settings.

The site will be published at:

```
https://<your-username>.github.io/atds/
```

---

## 🎮 Controls Overview

* **Spin direction:** Prograde / Retrograde
* **Obliquity:** 0–180°
* **Rotation period**
* **Asteroid diameter**
* **Thermal parameter (Θ)**
* **Bond albedo & emissivity**
* **YORP coefficient**
* **Simulation speed**
* **Vector visualization toggle**

---

## ⚠️ Model Scope & Limitations

* Orbital evolution is **parameterized**, not full N-body integration
* No explicit heat diffusion equation is solved
* Intended for **visualization and intuition**, not precision prediction

For high-fidelity simulations, dedicated tools such as **REBOUND**, **MERCURY**, or full thermophysical models should be used.

---

## 🎓 Intended Use Cases

* Undergraduate & graduate planetary science courses
* Conference demos and posters
* Outreach and public talks
* Conceptual testing of thermal parameter sensitivity

---

## 📌 Roadmap (Planned)

* Mean anomaly evolution (asteroid moving along orbit)
* RTN (radial–transverse–normal) force decomposition
* JPL SBDB target loading
* Educational “step-by-step” teaching mode
* Exportable plots of ( a(t) ), ( \omega(t) ), and obliquity

---

## 📄 License

MIT License

---

## ✨ Acknowledgements

Inspired by decades of research on thermal forces in small-body dynamics, including foundational work on the Yarkovsky and YORP effects in planetary science literature.
