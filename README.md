# The Munchies — Premium Vegetarian Restaurant

A modern, premium website for The Munchies — a pure-vegetarian restaurant in Madurai. Pure static site — HTML, CSS, vanilla JS. No frameworks, no build required.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, story, bento specialties, testimonials, gallery, booking |
| `menu.html` | Full tabbed menu (Starters, Pizzas, Pasta, Indian, Momos, Desserts) |
| `reviews.html` | Rating breakdown, guest reviews, "Write a review" form |
| `reservation.html` | Table booking form + hours + embedded map |
| `enquiry.html` | Contact form + FAQ |

---

## How to run

Pick whichever option matches your setup.

### Option 1 — VS Code Live Server (easiest, no terminal)

1. Install the **Live Server** extension by Ritwick Dey (VS Code will prompt automatically thanks to `.vscode/extensions.json`).
2. Open the project folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**.

The site opens at `http://127.0.0.1:5173/` and auto-reloads on save.

### Option 2 — npm / Vite (recommended for development)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173/`. Hot reload on every save.

To produce a production build in `/dist`:

```bash
npm run build
npm run preview
```

### Option 3 — One-line no-install server

```bash
npx serve . -p 5173
```

Or:

```bash
npm run serve
```

### Option 4 — Python (if Node isn't installed)

```bash
python -m http.server 5173
```

### Option 5 — Just double-click `index.html`

Works for quick viewing. Some features (like font loading from CDN) work fine, but it's not a real server, so use any of the above for development.

---

## Project structure

```
the-munchies/
├── index.html
├── menu.html
├── reviews.html
├── reservation.html
├── enquiry.html
├── css/
│   └── styles.css          # All theme styles (Fraunces + Inter + Caveat)
├── js/
│   └── main.js             # Navbar, tabs, form handlers, scroll reveal
├── assets/                 # Local images (currently empty — using CDN photos)
├── .vscode/                # Live Server + recommended extensions
├── package.json            # npm scripts (dev/build/preview/serve)
├── vite.config.js          # Vite dev server config
└── .gitignore
```

## Tech stack

- **HTML5** (5 pages, fully responsive)
- **CSS3** custom theme (no Tailwind or framework)
- **Vanilla JavaScript** (no jQuery / React)
- **Google Fonts** — Fraunces (editorial serif), Inter (UI), Caveat (handwritten accent)
- **Unsplash** — photography (replace with restaurant's own photos before launch)

## Editing the design

- All colors and spacing live in CSS custom properties at the top of `css/styles.css` (search for `:root`).
- Palette: deep forest `#1f2e18`, sage `#8da876`, terracotta `#c87456`, mustard `#d4a843`, cream `#f5efe3`.
- Typography scales via `clamp()` — change the min/max in the heading rules to adjust.

## Deployment

Any static host works — Netlify, Vercel, GitHub Pages, Cloudflare Pages, or just FTP to a regular web host.

For Netlify/Vercel: connect the repo, set build command to `npm run build` and publish directory to `dist`.

For a regular web host: just upload all files (except `node_modules/` and `dist/`).
