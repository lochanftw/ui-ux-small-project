# Brutal_Calc // Pastel Brutalism Calculator

A bold, tactile, and highly functional browser-based calculator designed using the contemporary **Pastel Brutalism** design aesthetic. Swapping monochrome harshness for warmth, it combines raw structural edges and thick borders with soft candy tones, micro-interactions, sound synthesis, and robust evaluation logic.

---

## 🎨 Visual Aesthetic & Design

- **Exposed Grid Construction**: Card containers and layout columns align to a rigid visual grid.
- **Thick Outlines**: Solid 3px black borders outline every interactive element and container.
- **Hard Offset Shadows**: Structural components feature flat, 6px zero-blur shadows to simulate depth.
- **Micro-Animations**: Keypads and panels translate 2-4px towards their shadows when hovered or clicked, mimicking mechanical button presses.
- **Theme Palette Switcher**: Toggle dynamically between six tailored visual palettes:
  - 💜 **Lavender Dream** (Default)
  - 🍓 **Strawberry Pink**
  - 🍵 **Mint Cream**
  - ❄️ **Powder Blue**
  - 🥞 **Warm Buttercream**
  - 🕶️ **Brutalist Dark Mode**

---

## 🚀 Key Features

1. **Robust Math Engine**: 
   - Uses a custom tokenizer and **Shunting-Yard algorithm** parser to evaluate expressions according to standard operator precedence (PEMDAS).
   - Operates entirely without using JavaScript's unsafe `eval()`.
   - Supports parenthesis nesting for complex equations.
2. **Operator Chaining**: Allow seamless sequential calculations (e.g., `5 + 3 × 2 = 11`) without resetting inputs.
3. **Float Precision Correction**: Mitigates JavaScript binary floating-point rounding issues (e.g., `0.1 + 0.2` outputs exactly `0.3` instead of `0.30000000000000004`).
4. **Division-by-Zero Safety**: Displays a warning indicator (`Division by Zero`) instead of crash states.
5. **Physical Sound Synth**: Uses the HTML5 Web Audio API to synthesize satisfying retro mechanical key clicks (bottom-out thuds and click transients) on keys, requiring no external audio file downloads. Can be toggled on/off in settings.
6. **Persistent History Log**: Stores the last 20 equations in `localStorage`. Click on any log entry to load its result back into the active workspace.
7. **Full Keyboard Mapping**: Direct support for system keys, highlighting active buttons on keypress to match mouse clicks.

---

## 🎹 Keyboard Bindings Reference

| System Key | Calculator Key / Action |
| :--- | :--- |
| `0` - `9` | Digits input |
| `.` | Decimal point |
| `+`, `-`, `*`, `/` | Addition (`+`), Subtraction (`−`), Multiplication (`×`), Division (`÷`) |
| `(` , `)` | Parentheses grouping |
| `Enter` or `=` | Evaluate expression |
| `Backspace` | Delete last entered character |
| `Escape` or `C` | Reset/Clear all inputs |

---

## 📂 File Architecture

- **[index.html](file:///c:/Users/locha/OneDrive/Desktop/Calculator/index.html)**: Defines the semantic layouts, card compartments, grids, and settings.
- **[style.css](file:///c:/Users/locha/OneDrive/Desktop/Calculator/style.css)**: Holds styling tokens, typography pairings (`Space Grotesk`, `Inter`, `Space Mono`), color theme palettes, and animation rules.
- **[app.js](file:///c:/Users/locha/OneDrive/Desktop/Calculator/app.js)**: Runs state variables, syntax parser, synthesizer clicks, shortcuts, and history drawers.

---

## ⚙️ How to Run

1. Simply double-click `index.html` to open the application in any modern web browser.
2. No local servers, compilations, or dependency downloads (`npm install`) are required.
