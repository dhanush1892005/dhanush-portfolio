
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { env } from "node:process";

export default defineConfig({
  vite: {
    base:
      env["GITHUB_ACTIONS"] === "true"
        ? "/dhanush-portfolio/"
        : "/",
  },
  tanstackStart: {
    server: {
      entry: "server",
    },
    prerender: {
      enabled: true,
      crawlLinks: false,
      routes: ["/"],
    },
  },
});
