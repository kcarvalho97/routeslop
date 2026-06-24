import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    exclude: ["node_modules/**", ".next/**", "tests/e2e/**"],
    coverage: {
      include: [
        "src/cache/**/*.ts",
        "src/domain/**/*.ts",
        "src/exports/**/*.ts",
        "src/optimisation/**/*.ts",
        "src/provenance/**/*.ts",
        "src/providers/**/*.ts",
        "src/routing/**/*.ts",
        "src/tolls/**/*.ts"
      ],
      reporter: ["json-summary", "text"],
      thresholds: {
        lines: 80,
        branches: 55,
        functions: 80,
        statements: 80
      }
    }
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  }
});
