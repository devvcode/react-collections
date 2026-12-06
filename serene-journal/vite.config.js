import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Assets use the same independent workspace path used by the collection build.
  base: process.env.APP_BASE_PATH || "/",
  plugins: [reactRouter()]
});
