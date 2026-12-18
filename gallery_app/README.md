# Noor — Women's Portrait Gallery (`gallery_app`)

A standalone React + Vite workspace application designed for the `devvcode/react-collections` monorepo and Vercel auto-deployment.

## Features
- **Festive Jewel-Tone Styling & Emerald Green Lining:** Crisp emerald-green architectural borders, corner flourishes, and vibrant accents in crimson red, royal blue, emerald green, and marigold yellow.
- **Auto-Loaded Local Images:** Automatically imports every `.jpg`, `.jpeg`, `.png`, `.webp`, and `.avif` image from `gallery_app/images/` via Vite's `import.meta.glob` (pre-configured for all 51 images currently in `gallery_app/images/`, and automatically picks up any new images you add later).
- **Animated Hero Showcase:** Full-bleed emerald-lined hero with floating jewel-tone orbs, interactive 3-card portrait showcase, live collection counter, and instant slideshow launch.
- **Masonry & Bento Grid Switcher:** Switch smoothly between a natural-height Pinterest-style Masonry layout and an editorial Bento Grid with spotlight tiles.
- **Fullscreen Lightbox & Slideshow:** Click any portrait to open the fullscreen viewer with keyboard navigation (`←`, `→`, `Space`, `F`, `Esc`), touch swipe, zoom toggle, thumbnail filmstrip, and adjustable autoplay slideshow (`3s` / `5s` / `8s`).
- **Color Palette Filters, Shuffle & Favorites:** Filter by jewel-tone collection, shuffle the gallery order, and bookmark favorites in `localStorage`.

## Setup in `devvcode/react-collections`
1. Extract the contents of `gallery_app.zip` directly into your existing `gallery_app/` folder (alongside your `gallery_app/images/` folder).
2. Run `npm install` at the repository root so npm workspaces links `gallery_app`.
3. Test locally with `npm run dev --workspace=gallery_app` or build the full monorepo with `npm run build` at the root.
4. Commit and push to `main` — Vercel will automatically discover `gallery_app`, add it to the homepage manifest, and deploy it at `/gallery_app/`.
