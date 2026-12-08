# CO.SO — Cocktails & Socials (Nagpur)

A responsive, single-page hospitality website for **CO.SO (Cocktails & Socials)** located on the 8th Floor, Sardar, Plot No. 8, Mount Road, Mohan Nagar, Nagpur.

## Inspiration & Design Direction
- **Layout & Atmosphere:** Inspired by the warm editorial dining layout and paced scroll storytelling of `cervejariacaxarias.pt/en/home/`, adapted to CO.SO's own organic rooftop aesthetic.
- **Color System:** Obsidian (`#121110`), Espresso (`#1A1816`), Warm Travertine (`#F5F1EA`), Stone (`#EAE3D7`), and Brushed Brass (`#B89356`).
- **Typography:** Cormorant Garamond (editorial serif headings) paired with Plus Jakarta Sans (UI & body text).

## Built With
- Semantic **HTML5** (`index.html`) — sticky navigation, marquee, story section, interactive 3-space showcase, 6-category menu, 10-photo gallery lightbox, guest reviews, service schedule table, and table reservation modal.
- **Vanilla CSS** (`styles.css`) — custom properties, Flexbox, CSS Grid, responsive breakpoints, and `prefers-reduced-motion` support.
- **Vanilla JavaScript** (`script.js`) — DOM manipulation, dietary filtering (`All Selections` / `Vegetarian Only`), lightbox keyboard navigation, reservation validation, and clipboard copy.

## Project Structure
- `index.html` — Main landing page markup
- `styles.css` — Complete design tokens, typography, layout, and responsive styles
- `script.js` — Interactive menu, spaces switcher, lightbox, and reservation modal logic
- `assets/aistudio/` & `public/assets/aistudio/` — Real CO.SO Nagpur photography (relative paths for static hosting)

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```
