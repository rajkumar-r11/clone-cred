# CRED Website Clone (React)

A responsive, CRED-inspired fintech landing page built for learning and portfolio use. **Not affiliated with CRED.**

## Tech stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion
- Locomotive Scroll (smooth scroll + parallax)
- Swiper.js
- React Icons

## Sections

- Hero (dark theme, gradients, floating cards)
- Trust / members-only
- Features (6 cards + mobile swiper)
- NeoPOP UI showcase
- Testimonials & animated stats
- Security
- Footer

## Getting started

**Important:** run commands inside the `cred-clone` folder (not the parent `Project` folder).

```bash
cd cred-clone
npm install
npm run dev
```

On Windows you can also double-click **`start-dev.bat`** in the `cred-clone` folder.

The terminal will show the real URL, for example:

```
➜  Local:   http://localhost:5173/
```

Open that exact URL in your browser. If port 5173 is busy, Vite may use **5174** — use whatever port the terminal prints.

**Site not loading?**

1. Keep the terminal window open while developing (closing it stops the server).
2. Use the URL from the terminal, not an old bookmark.
3. Try `http://127.0.0.1:5173` if `localhost` fails.
4. Run `npm install` again if you see module errors.

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Push this folder to GitHub.
2. Import the repo on [vercel.com](https://vercel.com) — Vite is auto-detected.
3. Or run `npx vercel` from `cred-clone` after installing the Vercel CLI.
