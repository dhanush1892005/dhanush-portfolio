
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: process.env.GITHUB_ACTIONS
      ? "/dhanush-portfolio/"
      : "/",
  },

  tanstackStart: {
    server: { entry: "server" },

    // Disable the conflicting Lovable/TanStack prerender step
    prerender: {
      enabled: false,
    },
  },

  nitro: {
    preset: "github-pages",
    prerender: {
      crawlLinks: true,
      routes: ["/"],
    },
  },
});
