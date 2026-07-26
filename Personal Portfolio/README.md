# Creative Personal Portfolio — Mixed Media Design

A premium, highly interactive personal portfolio website designed for **Lochan** (Creative Developer & UI/UX Designer). The project is built using a raw, tactile **Mixed Media Collage** design aesthetic, combining structured frontend grid mechanics with organic analog layers.

## 🎨 Design System & Philosophy

This project adopts the **Mixed Media Design** style, characterized by the intentional pairing of contrasting creative languages:

### Color Palette
- **Canvas Cream** (`#F5F0E8`): Warm paper-like primary background.
- **Charcoal Depth** (`#2C2C2E`): Grounding dark tone for margins, text, and lines.
- **Terracotta Burn** (`#C0603D`): Primary warm focus accent for borders and buttons.
- **Aged Ochre** (`#D4A95A`): Golden secondary accents and highlights.
- **Sage Patina** (`#7A9E7E`): Muted organic mid-tone.
- **Slate Blue** (`#5B7A94`) & **Deep Plum** (`#5C3A5E`): Cool counterbalance tones.

### Typography
- **Headlines**: *Instrument Serif* (editorial elegance) and *Syne* (wide, impactful display weights).
- **Labels, Tags, Navigation**: *Space Grotesk* (geometric UI layouts).
- **Body copy**: *DM Sans* (clean, highly readable).
- **Handwritten Notes**: *Caveat* (tactile hand-drawn annotations).

---

## 🛠️ Feature Checklist

- [x] **Hero/Profile**: Name, role title, and Polaroid photo frame holding the custom [avatar.png](assets/avatar.png) profile.
- [x] **About Me Section**: Editorial biographical summary paired with a stacked collage artwork panel.
- [x] **Skills Grid**: A full, 12-item grid of technical capabilities styled as torn paper scraps. Uses clean vector inline SVGs (no emojis) for high design fidelity.
- [x] **Featured Projects**: 3 distinct cards representing selected works, complete with project descriptions, tech tags, layout schematics, and GitHub link placeholders.
- [x] **Centered Contact Details**: Minimal centered layout displaying location tags, mailto link, and circular social buttons (GitHub and LinkedIn).
- [x] **Smooth Scroll**: Navigation links smoothly slide to anchored sections using CSS-native scroll configurations.
- [x] **Dark Mode Toggle**: Persistent solar/lunar toggle button that switches theme variables and saves preferences to `localStorage`.
- [x] **Lerped Parallax Scroll**: Staggered translate physics on floating shapes, rectangles, and avatar frames, computed smoothly on page scroll.
- [x] **Click Stamp Canvas**: Spawns random, colored SVG doodles (stars, hearts, arrows, loops) at cursor coordinates on document click (decaying after 6 seconds).
- [x] **Fully Responsive**: Scales cleanly down to mobile viewports with centered stacking and vertical flex columns.

---

## 📂 File Architecture

```
Personal Portfolio/
│
├── assets/
│   └── avatar.png           # User profile photo asset
│
├── index.html               # Semantic HTML structure & SVGs
├── index.css                # Stylesheet, keyframe animations & media breakpoints
├── index.js                 # Smooth parallax, theme toggle & stamp scripts
└── README.md                # Project documentation
```

---

## 🚀 Local Installation & Run

1. Clone or copy this directory structure to your local workstation.
2. Launch a local web server from the project root. For example, using Python or Node:
   
   **Python:**
   ```bash
   python -m http.server 8080
   ```

   **Node.js (http-server):**
   ```bash
   npx http-server -p 8080
   ```

3. Open your browser and navigate to:
   [http://localhost:8080/index.html](http://localhost:8080/index.html)

---

## ⚙️ Cache-Busting Optimization
Resources are linked in `index.html` using version query parameters (e.g., `index.css?v=2.0` and `index.js?v=2.0`). If you make manual adjustments to the stylesheet or JavaScript file, increment these query flags to force client browsers to immediately fetch the new configurations without requiring a hard cache clear.
