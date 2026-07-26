# To-Do Checker

An interactive, premium To-Do web application built with a warm, cozy, and rustic-neutral aesthetic inspired by traditional "Live Laugh Love" domestic typography. The application allows you to manage daily tasks with a focus on simplicity, readability, and neat styling.

## Features

- **Cozy Design System**: Warm cream backgrounds (`#FAF7F2`), light linen containers (`#F0EBE3`), dark walnut accent headers, and custom botanical SVG illustrations.
- **Task Management**:
  - **Add Tasks**: Form validation prevents empty/blank items. Newly added tasks instantly land in the pending list.
  - **Inline Editing**: Allows modifying task content inline directly inside the list card. Toggling edit mode automatically focuses the text field.
  - **Complete/Revert Toggle**: Move tasks between "Pending" and "Completed" lists using custom round check controls.
  - **Permanent Delete**: Permanently remove items from either list.
  - **Local Persistence**: All tasks are automatically saved to `localStorage` and persist through page reloads.
- **Task Analytics**: Real-time counter indicators for pending and completed lists.
- **Dynamic Timestamps**: Displays the exact date and time when each task was created, and when it was completed.
- **Organic Empty States**: Shows beautiful, custom messages when lists are empty (e.g. encouraging relaxation when pending lists are clear).

## Tech Stack

- **Structure**: Semantic HTML5
- **Style**: Custom CSS3, responsive two-column grid layout, Google Web Fonts integration (`Great Vibes`, `Dancing Script`, `Amatic SC`, `Raleway`, `Lora`, `Satisfy`, `Homemade Apple`).
- **Behavior**: Pure Vanilla ES6 JavaScript (zero external dependencies).

## Installation & Setup

1. **Clone or copy the files** to your local environment:
   - `index.html`
   - `styles.css`
   - `app.js`
2. **Open index.html** directly in any modern browser, or serve it using a lightweight local web server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Node.js
   npx http-server
   ```
3. Open `http://localhost:8000` to interact with the application.
