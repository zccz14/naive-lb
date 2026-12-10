import { bindings, defineConfig } from "cf/config";
import entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "naive-lb",
    entrypoint,
    compatibilityDate: "2026-11-01",
    workersDev: true,
    env: {
      NAIVE_BASE: bindings.text("https://api.naive.ai/v1"),
    },
  },
});
