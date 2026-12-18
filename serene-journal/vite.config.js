import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

const rawBasePath = (process.env.APP_BASE_PATH || "/").trim();
const base = rawBasePath === "/"
  ? "/"
  : "/" + rawBasePath.replace(/^\/+|\/+$/g, "") + "/";

export default defineConfig({
  // Assets and React Router basename share the same normalized workspace path.
  base,
  plugins: [reactRouter()]
});
