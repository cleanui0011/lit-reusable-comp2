import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import path from "path";

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "LitWcKit",
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      // Keep lit as external (peerDependency)
      external: ["lit"],
      output: {
        globals: {
          lit: "lit"
        }
      }
    },
    sourcemap: true
  },
  plugins: [
    dts({
      insertTypesEntry: true
    })
  ]
});
