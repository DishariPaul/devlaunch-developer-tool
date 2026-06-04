# ⚡ DevLaunch

> A single-file developer dashboard — color palettes, gradients, shadows, passwords, AI prompts, and code snippets. Zero dependencies.

![HTML](https://img.shields.io/badge/HTML-5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/dependencies-none-30d158?style=flat-square)

---

## Features

### 🧰 Developer Tools
| Tool | What it does |
|---|---|
| **Color Palette Generator** | Pick a seed color and scheme (analogous, triadic, complementary, tetradic, monochromatic) to instantly generate a 5-color palette. Click any swatch to copy the hex. |
| **CSS Gradient Generator** | Build linear, radial, or conic gradients with multi-stop support, angle control, and live preview. Outputs copy-ready CSS. |
| **Box Shadow Generator** | Adjust H/V offset, blur, spread, opacity, color, and inset mode with real-time sliders. Copies the full `box-shadow` CSS declaration. |
| **Password Generator** | Crypto-secure passwords (`crypto.getRandomValues`) with configurable charset, length slider up to 64 chars, ambiguous character exclusion, and a visual strength meter. |

### 💡 AI Prompt Library
- 15 curated prompts across 7 categories: Writing, Coding, Marketing, Analysis, Creative, Productivity, Research
- Live search and category pill filters
- One-click copy and save to Favorites

### 📋 Code Snippets
- 8 battle-tested patterns in JS and CSS
- Includes: debounce, fetch with retry, deep clone, glassmorphism card, gradient text, custom scrollbar, staggered animation, and a React `useLocalStorage` hook
- Searchable by title, language, or tag

### ⭐ Favorites
- Star any prompt or snippet to save it
- Persisted to `localStorage` — survives page refreshes and browser restarts
- Dedicated Favorites section with grouped Prompts / Snippets view

### ✨ UI & UX
- Dark / light mode toggle (persisted)
- Glassmorphism aesthetic with ambient gradient blobs
- Responsive layout with collapsible sidebar on mobile
- Smooth section transitions and hover micro-interactions
- Toast notifications for copy and save actions

---

## Getting Started

No build step. No npm install. Just open the file.

```bash
git clone https://github.com/your-username/devlaunch.git
cd devlaunch
open devlaunch.html   # or double-click it
```

Or drop `devlaunch.html` anywhere and open it in a browser — it works offline.

---

## Project Structure

```
devlaunch.html   ← entire app: HTML + CSS + JS in one file (~1400 lines)
README.md
```

Everything lives in a single self-contained file with no external dependencies beyond two Google Fonts (`Syne` and `JetBrains Mono`), which load from CDN but degrade gracefully offline.

---

## Customization

All design tokens are CSS custom properties at the top of the `<style>` block:

```css
:root {
  --accent:  #00e5ff;   /* primary accent */
  --accent2: #bf5af2;   /* secondary accent */
  --accent3: #ff6b35;   /* tertiary accent */
  --radius:  14px;      /* card border radius */
  --sidebar-w: 240px;   /* sidebar width */
}
```

To add your own prompts or snippets, extend the `PROMPTS` or `SNIPPETS` arrays in the `<script>` block.

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires:
- `crypto.getRandomValues` — for password generation
- `navigator.clipboard` — for copy-to-clipboard
- CSS `backdrop-filter` — for glassmorphism (gracefully degrades)

---

## License

MIT — do whatever you want with it.