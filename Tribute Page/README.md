# Eiichiro Oda Tribute Page

A visually immersive, responsive tribute website dedicated to **Eiichiro Oda**, the legendary Japanese manga artist and creator of *One Piece*. The page is designed and built utilizing a premium **Ukiyo-e (traditional Japanese woodblock print)** design language, pairing historic Eastern print styling with modern responsive web standards.

---

## 🎨 Design Aesthetics & Visual System

To honor the creator of *One Piece*—specifically mirroring the thematic visual layout of the *Wano Country Arc*—this project applies a customized Ukiyo-e styling framework:

### 1. Traditional Pigment Color Palette
- **`#F5F0E1` (Gofun / Oyster Shell White)**: Primary background color simulating premium handmade washi paper.
- **`#EDE4D3` (Torinoko / Eggshell)**: Secondary background used for quote framing and cards.
- **`#1B4B7A` (Ai-iro / Prussian Indigo)**: Deep ocean blue accent representing Luffy's maritime adventure.
- **`#C34A36` (Shu-iro / Vermillion)**: Warm accent color used for red hanko stamps and highlighted borders.
- **`#1C1C1C` (Sumi Ink)**: Deep ink black used for outlines, headings, and primary text.

### 2. High-Contrast Typography
- **Headings & Displays**: `Playfair Display` and `Shippori Mincho` to capture the look of hand-carved woodblock characters and brush-stroke calligraphic weight.
- **Body Text**: `Cormorant Garamond` and `Noto Serif JP` for elegant, clean, and classic paper press readability.
- **Section Headers**: `Cinzel` for formal, capitalized accents.

### 3. Woodblock Graphic Features
- **Keyline Borders**: All layouts, images, and card panels feature bold `3px solid var(--ukiyo-sumi)` outlines.
- **Registration Shifting**: The collage frames feature offset borders to mimic the visual shifting that occurs during manual woodblock print presses.
- **Hanko (Seal Stamp) Badges**: The brand headers, signatures, and biography sections display custom red seal stamps utilizing traditional Kanji characters.
- **Vertical Calligraphy Text**: Sidebars utilize `writing-mode: vertical-rl` to display traditional Japanese calligraphy accents vertically along the pages.
- **Washi Paper Grain Overlay**: A subtle SVG noise overlay filter is embedded inside the CSS backgrounds to replicate the textured substrate of washi paper.

---

## 🛠️ Implemented Features

1. **Header Navigation**: A sticky menu with calligraphic ink-stroke hover transitions and a red stamp signature brand icon.
2. **Hero Banner**: A split-grid displaying a custom photographic collage of Eiichiro Oda at work, framed in double woodblock outlines with offset registrar shadows.
3. **Four-Paragraph Biography**: A detailed narrative highlighting Oda's early inspirations (Akira Toriyama's *Dragon Ball*), his industry experience under Nobuhiro Watsuki (*Rurouni Kenshin*), the serialization of *One Piece*, and his historical work ethic.
4. **Key Achievements Chronology**: Styled woodblock cards tracking his life milestones from his birth in Kumamoto to breaking the Guinness World Record for comic sales.
5. **Traditional Quote block**: A distinct block showcasing the quote *"Dreams never end."* with traditional framing brackets and safflower-red hues.
6. **Legacy Grid Panels (Byōbu style)**: Folding screen-styled layout cards explaining why his boundless imagination, inspiring philosophies, and perseverance have inspired generations.
7. **Sumi-ink themed Footer**: A dark footer organizing project resources, links, copyrights, and a closing thematic quote.

---

## 📂 Project Structure

```
Tribute Page/
├── index.html                # Semantic HTML5 page layout (without comments)
├── styles.css                # Ukiyo-e styling layout & design system (without comments)
├── eiichiro-oda-collage.png  # Photo collage of Eiichiro Oda at work
└── README.md                 # Project details & document guide (this file)
```

---

## 🚀 How to Run Locally

You can open and view this project on your local machine instantly:
1. Navigate to the project directory.
2. Double-click `index.html` to open it directly in any modern web browser (Google Chrome, Microsoft Edge, Safari, Mozilla Firefox).
3. Alternatively, if you are editing with VS Code, right-click `index.html` and choose **"Open with Live Server"**.
