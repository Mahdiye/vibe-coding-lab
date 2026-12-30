import { defineConfig } from "vite";
import { existsSync, readFileSync } from "node:fs";

// Keep the private component build out of Git and public CI.
export default defineConfig(({ command, mode }) => ({
  base: "./",
  plugins: [
    {
      name: "local-ekb-preview",
      resolveId(id) {
        if (id === "virtual:ekb-preview") return "\0ekb-preview";
      },
      load(id) {
        if (id !== "\0ekb-preview") return;
        const file = "node_modules/.cache/ekb/preview.html";
        return (
          "export default " +
          JSON.stringify(
            (command === "serve" || mode === "local-preview") &&
              existsSync(file)
              ? readFileSync(file, "utf8")
              : "",
          )
        );
      },
    },
  ],
}));
