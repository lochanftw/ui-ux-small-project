# Ukiyo-e Temperature Converter (浮世絵温度変換)

An interactive, responsive, and lightweight web utility that converts temperature values between **Celsius**, **Fahrenheit**, and **Kelvin** with real-time numeric validation and physical absolute zero boundary checks.

The website's user interface is styled according to the traditional Japanese **Ukiyo-e** (浮世絵) woodblock print aesthetic, incorporating curated mineral pigment colors, bold sumi-ink outlines, washi paper texturing, asymmetric design principles, and custom red seal stamp (*hanko*) elements.

---

## 🌸 Key Visual Characteristics (Ukiyo-e Theme)

- **Pigment Palette**: Rooted in Edo-period colors (Indigo Blue `#1B4B7A`, Vermillion Red `#C34A36`, Eggshell `#EDE4D3`, and Cherry Blossom Pink `#FEEEED`).
- **Bold Outlines**: Every form, input, and card is framed by solid, dark, and confident borders representing traditional carved woodblock key-blocks.
- **Washi Substrate**: The background is overlaid with a subtle SVG noise filter to represent the fibrous warmth of traditional handmade paper.
- **Hanko Stamps**: Custom red seal stamp ornaments are used as branding and visual accents (containing the character `温` for Temperature/Warmth).
- **Asymmetric Focus**: Features off-center weight distribution and clean breathing space (*ma*) instead of crowded digital layouts.

---

## ⚡ Features & Requirements Checked

- [x] **Numeric Input Validation**: Restricts input to valid real numbers using a precise regular expression filter. Rejects text, special characters, and formatting anomalies on-the-fly and displays warning panels.
- [x] **Flexible Unit Selectors**: Dropdown selection allows picking the source input format (Celsius, Fahrenheit, Kelvin) dynamically.
- [x] **Simultaneous Conversions**: Concurrently renders calculations across all three metrics in a grid layout (highlighting the active source card).
- [x] **Manual Convert Button**: Tactile, shadow-shifting vermillion button triggers calculations on click.
- [x] **Result Labels**: Formats degree results clearly with dynamic decimal precision and correct labels (`°C`, `°F`, `K`).
- [x] **Absolute Zero Safeguard**: Restricts entries from falling below absolute zero (`-273.15°C`, `-459.67°F`, or `0 K`). Displays error blocks for violations.
- [x] **Flawless Mobile Rendering**: Custom media queries convert results cards into stacked horizontal flexbox rows on viewports under `500px` to fit on small phone screens without any horizontal overflow or vertical crowding.

---

## 📂 Project Structure

The project codebase is written using clean, precise vanilla code:

```bash
├── index.html     # Semantic markup container for the converter form, outputs, and hanko seals (54 lines)
├── style.css      # Core design tokens, mincho typography pairings, and layout media overrides (238 lines)
└── script.js      # Strict numeric checkers, physical absolute zero safeguards, and conversions (80 lines)
```

---

## 🚀 How to Run Locally

1. Clone or download the repository workspace directory.
2. Locate the file [index.html](file:///c:/Users/locha/OneDrive/Desktop/Temperature%20Converter%20Website/index.html) in your filesystem.
3. Double-click the file to open it directly in any modern web browser (no development servers, packages, or builds required).
4. For mobile viewport testing, open the browser's developer inspect tool (F12) and toggle device simulation mode.
