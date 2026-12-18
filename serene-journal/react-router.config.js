import {
  CATEGORIES,
  EDITORIAL_POSTS,
  FEATURED_STORY
} from "./src/data/editorialPosts.js";

const rawBasePath = (process.env.APP_BASE_PATH || "/").trim();
const appBasePath = rawBasePath === "/"
  ? "/"
  : "/" + rawBasePath.replace(/^\/+|\/+$/g, "") + "/";

function slugifyCategory(category) {
  return category
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const allEditorialPosts = [FEATURED_STORY, ...EDITORIAL_POSTS];

export default {
  appDirectory: "app",
  basename: appBasePath,
  buildDirectory: "build",
  ssr: false,

  // Each published post and each category receives its own build-time HTML file.
  // Paths here are relative to the router basename, not the repository root.
  prerender: async () => [
    "/",
    "/blog",
    ...CATEGORIES.map((category) => "/category/" + slugifyCategory(category)),
    ...allEditorialPosts.map((post) => "/blog/" + post.slug)
  ]
};
