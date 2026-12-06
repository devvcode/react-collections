import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CATEGORIES,
  EDITORIAL_POSTS,
  FEATURED_STORY
} from "../src/data/editorialPosts.js";

const appDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const clientDirectory = resolve(appDirectory, "build/client");
const outputDirectory = resolve(appDirectory, "dist");
const basePath = (process.env.APP_BASE_PATH || "/").replace(/\/+$/, "") || "/";
const baseSegments = basePath.split("/").filter(Boolean);
const prerenderDirectory = baseSegments.length
  ? resolve(clientDirectory, ...baseSegments)
  : clientDirectory;

if (!existsSync(clientDirectory)) {
  throw new Error("React Router did not create build/client. Static export stopped.");
}

if (!existsSync(prerenderDirectory)) {
  throw new Error(
    "Expected prerendered route directory was not found: " + prerenderDirectory +
    ". Check the React Router basename and static prerender configuration."
  );
}

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });

// React Router nests prerendered files under the configured basename. Flatten
// that directory because the parent monorepo copies dist/ into dist/serene-journal/.
for (const entry of readdirSync(clientDirectory, { withFileTypes: true })) {
  if (baseSegments.length && entry.name === baseSegments[0]) continue;

  cpSync(
    resolve(clientDirectory, entry.name),
    resolve(outputDirectory, entry.name),
    { recursive: true }
  );
}

if (baseSegments.length) {
  for (const entry of readdirSync(prerenderDirectory, { withFileTypes: true })) {
    cpSync(
      resolve(prerenderDirectory, entry.name),
      resolve(outputDirectory, entry.name),
      { recursive: true }
    );
  }
}


// React Router creates a dedicated SPA fallback when "/" is prerendered with
// ssr:false. Publish it as Vercel's static 404 document so unknown paths still
// hydrate the app and render the route-level not-found screen.
const spaFallback = resolve(outputDirectory, "__spa-fallback.html");
if (existsSync(spaFallback)) {
  cpSync(spaFallback, resolve(outputDirectory, "404.html"));
}

function categorySlug(category) {
  return category
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function normalizeOrigin(value) {
  if (!value) return null;
  const withProtocol = /^https?:\/\//i.test(value) ? value : "https://" + value;
  return new URL(withProtocol).origin;
}

const origin = normalizeOrigin(
  process.env.PUBLIC_SITE_URL ||
  process.env.VITE_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL
);

const appBase = basePath === "/" ? "/" : basePath + "/";
const allPosts = [FEATURED_STORY, ...EDITORIAL_POSTS];

if (origin) {
  const paths = [
    "",
    "blog/",
    ...CATEGORIES.map((category) => "category/" + categorySlug(category) + "/"),
    ...allPosts.map((post) => "blog/" + post.slug + "/")
  ];
  const urls = paths.map((path) => origin + appBase + path);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => "  <url><loc>" + xmlEscape(url) + "</loc></url>"),
    "</urlset>"
  ].join("\n");

  writeFileSync(resolve(outputDirectory, "sitemap.xml"), sitemap + "\n", "utf8");

  const feedItems = allPosts.map((post) => {
    const url = origin + appBase + "blog/" + post.slug + "/";
    return [
      "<item>",
      "<title>" + xmlEscape(post.title.replace(/\n/g, " ")) + "</title>",
      "<link>" + xmlEscape(url) + "</link>",
      "<guid isPermaLink=\"true\">" + xmlEscape(url) + "</guid>",
      "<description>" + xmlEscape(post.excerpt) + "</description>",
      "<pubDate>" + new Date(post.publishedAt + "T00:00:00Z").toUTCString() + "</pubDate>",
      "</item>"
    ].join("");
  });

  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0"><channel>',
    "<title>Serene — Beautiful Life &amp; Style Blog</title>",
    "<link>" + xmlEscape(origin + appBase) + "</link>",
    "<description>Ideas and inspiration for a life well-lived.</description>",
    ...feedItems,
    "</channel></rss>"
  ].join("\n");

  writeFileSync(resolve(outputDirectory, "feed.xml"), feed + "\n", "utf8");
} else {
  console.warn(
    "PUBLIC_SITE_URL is not set and Vercel did not provide a deployment URL. " +
    "Sitemap and RSS output were skipped; set VITE_SITE_URL for canonical metadata too."
  );
}

const prerenderedHtml = [];
function walk(directory, relative = "") {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const entryPath = resolve(directory, entry.name);
    const relativePath = relative ? relative + "/" + entry.name : entry.name;
    if (entry.isDirectory()) walk(entryPath, relativePath);
    else if (entry.name === "index.html") prerenderedHtml.push(relativePath);
  }
}
walk(outputDirectory);

const expectedPageCount = 2 + CATEGORIES.length + allPosts.length;
if (prerenderedHtml.length !== expectedPageCount) {
  throw new Error(
    "Expected " + expectedPageCount + " prerendered HTML pages but found " +
    prerenderedHtml.length + ". Check the prerender route list and basename export."
  );
}

console.log("Static export ready: " + outputDirectory);
console.log("Pre-rendered HTML documents: " + prerenderedHtml.length);
for (const page of prerenderedHtml) console.log("  " + page);
