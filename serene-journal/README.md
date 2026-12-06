# Serene — Beautiful Life & Style Blog

Serene is an editorial lifestyle blog built with React 19, Vite 8 and React Router Framework Mode. It uses static prerendering (SSG) for the homepage, journal archive, category archives and every article page. After hydration, internal links use React Router client-side navigation without full page reloads.

## Routes

- /serene-journal/ — homepage
- /serene-journal/blog/ — complete article archive
- /serene-journal/category/travel/ — category archive (all six categories are generated)
- /serene-journal/blog/santorini-days/ — individual article page
- /serene-journal/blog/simple-things-beautiful-days/ — featured story page

The deployed path is configured through APP_BASE_PATH. The parent repository sets it to /serene-journal/ when it runs the independent workspace build. Running this project on its own uses /.

## Requirements

React Router 8 requires Node.js 22.22 or later (or Node.js 24 or later).

## Run locally

From the repository root:

~~~bash
npm install
npm run dev --workspace=serene-journal
~~~

Or from this directory:

~~~bash
npm install
npm run dev
~~~

## Build

~~~bash
npm run build
~~~

React Router writes its prerendered output to build/client. The export script flattens the configured basename directory into the workspace dist folder. The monorepo build collector then copies that folder to the root deployment at dist/serene-journal/.

## Mock content and build-time loading

Route loaders fetch from DummyJSON during the build. Editorial titles, stable slugs, category labels and cover photography come from src/data/editorialPosts.js. Remote DummyJSON response bodies and engagement metadata are merged into that editorial dataset. If the API is unavailable, the build automatically falls back to the local editorial content.

Set VITE_BLOG_API_URL to replace the mock API endpoint.

## SEO

Each route has its own title, description and Open Graph/Twitter metadata. Article pages also contain BlogPosting JSON-LD. The static export writes sitemap.xml and feed.xml when it can determine the public site origin.

Set VITE_SITE_URL (for example, https://your-domain.example, without the application path) to generate absolute canonical URLs and social metadata. Vercel's production project URL or deployment URL is used as a fallback for the sitemap and RSS feed.

## Static rendering behaviour

- All routes listed in react-router.config.js are generated as HTML during the build.
- Route loader data is written to static data files for client-side navigations.
- No runtime React Router server is deployed; Vercel serves static files.
- A new article added to editorialPosts.js is included in the next build's article prerender list and sitemap/feed.
