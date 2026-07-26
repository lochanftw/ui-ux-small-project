# Feastables Cozy Gamer Landing Page

A visually polished, responsive, and lightweight static landing page for MrBeast's chocolate brand **Feastables**, styled around the **Cozy Gamer Aesthetic**. 

The design rejects aggressive, high-energy neon RGB styles of mainstream gaming layouts in favor of warmth, softness, domestic comfort, and a relaxed "sanctuary" feel. 

---

##  Design System

### 1. Color Palette (Warm & Desaturated)
- **Background (Light)**: Warm Cream (`#F5F0E8`) with a subtle dot texture.
- **Background (Dark Panels)**: Linen (`#FAF6F0`) and Earthy Wood texture (`#E8D5BD`).
- **Primary Accent**: Sage Green (`#A3B18A`) for buttons and headers.
- **Secondary Accent**: Dusty Rose (`#D4A0A0`) for custom washi-tape labels.
- **Warm Glow Highlight**: Soft Amber (`#E8C07A`) for button borders and focus indicators.
- **Typography (Light BG)**: Cocoa Brown (`#4A3F35` and `#3E3229`) to achieve high contrast (exceeding WCAG 4.5:1 standards) while remaining warm.

### 2. Typography
- **Headings**: **Quicksand** (rounded geometric sans-serif for approachability).
- **Body Text**: **Nunito** (soft terminals, high readability).
- **Pixel Details**: **Press Start 2P** (clean pixel-art font for small tags and gamer badges).
- **Handwritten Details**: **Caveat** (cursive script used for authentic notebook annotations).

### 3. Aesthetics & Motifs
- **Cozy Cards**: Large border radius (`16px`) with soft drop-shadows.
- **Washi Tape Tags**: Rotated stickers used to frame titles and images organically.
- **Quest Log Stats Panel**: Styled like an RPG inventory stats sheet with clean tabular rows.
- **Pegboard Reviews**: Reviews set up like a studio pegboard holding polaroids rotated at organic angles.

---

##  Feature Checklist & Tech Stack

### Tech Stack
- **Structure**: HTML5 (Semantic tags: `<header>`, `<main>`, `<section>`, `<footer>`).
- **Styles**: CSS3 (no external styling frameworks, fully custom variables, flexbox, and grid layouts).
- **Interactions**: CSS only (no Javascript dependencies, pure static code for extreme efficiency).

### Features Implemented
* **Sticky Navbar**: Stays at the top of the viewport on scroll. Resizes and wraps centered elements on mobile.
* **Hero Section**: Includes a warm title, description, dual action buttons, and a themed hero image.
* **Snack Station (Section 1)**: Displays 5 Feastables products in a flex-wrap card layout.
* **Why Simple? / Quest Stats (Section 2)**: Highlights MrBeast's founding facts (launched 2022, USA & international markets, conscious snacking target) on a gaming stats log.
* **Sanctuary Setup (Section 3)**: Pins community reviews on an organic pegboard.
* **Complete Footer**: Divided into 4 columns containing Brand tagline, Explore navigation anchors, Placeholder Snack Support contacts (Email, Phone, Location), and newsletter mock input.
* **No Element Overlap**: Box-sizing configured to `border-box` with explicit padding and margin rules.
* **Fully Responsive**: Adapts seamlessly to desktop, tablet, and mobile viewports.

---

##  File Structure

Landing Page/
├── assets/
│   └── hero-feastables-chocolate.png  # Cozy product banner illustration
├── index.html                         # Semantic page markup
├── index.css                          # Custom CSS variables, layouts & mobile adaptions
└── README.md                          # Project documentation
```

---

## How to Run the Project Locally

Because the page is static HTML5 and CSS3, you can run it directly:

1. **Directly in Browser**:
   Double-click the `index.html` file in your directory to open it in Chrome, Edge, or Firefox.

2. **Using a Local HTTP Server (Recommended)**:
   To ensure fonts and asset caching rules load correctly, run a server inside the directory:
   
   * **Node.js**:
     ```bash
     npx http-server -p 8000
     ```
   * **Python 3**:
     ```bash
     python -m http.server 8000
     ```
   
   Once started, navigate to `http://localhost:8000/` in your browser.
