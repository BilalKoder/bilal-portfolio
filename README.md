# Syed Bilal Ali — Portfolio ⚡

A premium, SaaS-grade developer portfolio. Dark, glassmorphic, neon — built to be **remembered**.
Zero frameworks, zero build step, zero `npm install`. Just open it.

## Run it

```bash
# Option A — just double-click index.html

# Option B — local server (recommended, so the resume download works)
cd "bilal-portfolio"
python -m http.server 5173
# → http://localhost:5173
```

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | All sections & markup |
| `styles.css` | Design system, glassmorphism, animations, responsive |
| `script.js`  | Particles, cursor, typing, palette, AI bot, easter eggs |
| `404.html`   | Custom "404 — Motivation Not Found" page |
| `assets/`    | Drop screenshots & your resume PDF here |

## Features

- 🚀 Boot-sequence loading screen (`Initializing Developer…`)
- 🖱️ Custom cursor + magnetic buttons + canvas particle field
- ⌨️ Command palette — **Ctrl / ⌘ + K**
- 🤖 Floating offline AI assistant (BilalBot)
- 🧠 Story cards, floating skill pills, product-style project cards, animated timeline, AI Lab, animated counters, /now page, blog
- 🎮 Easter eggs: **Konami code** (↑↑↓↓←→←→BA), 🐛 bug button, ☕ coffee mug, and a `console.log` greeting for fellow devs
- 🔊 Subtle WebAudio sound toggle
- 📱 Fully responsive · ♿ respects `prefers-reduced-motion`

## ⚠️ Do this before sharing

1. **Add your resume**: save your PDF as `assets/Syed_Bilal_Ali_Resume.pdf` (the Download buttons point here).
2. **Fix the links**: in `index.html`, replace the placeholder LinkedIn (`https://www.linkedin.com/`) and GitHub (`https://github.com/`) URLs with your real profiles.
3. **Add screenshots** (optional): drop real project images into `assets/` and swap the CSS mock window in `.project__shot` for `<img>` tags.

## Deploy

Drag the folder onto **Netlify Drop**, push to **Vercel** / **GitHub Pages**, or any static host. It's all static files.

> Want this ported to a real **Next.js + Tailwind + Framer Motion** project? The content is already data-driven (arrays in `script.js`) so it maps cleanly to React components — say the word.
