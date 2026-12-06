import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("blog", "routes/blog-index.jsx"),
  route("blog/:slug", "routes/blog-post.jsx"),
  route("category/:categorySlug", "routes/category.jsx"),
  route("*", "routes/not-found.jsx")
];
