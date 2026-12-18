import path from "node:path";

import { build } from "rolldown";

const cwd = path.join(import.meta.dirname, "..");

// Keep require("./compile") lazy while sharing code between the entries.
await build({
  cwd,
  input: ["src/translator/index.js", "src/translator/compile.js"],
  platform: "node",
  external: [/^[^./]/, "./compile"],
  onLog(level, log, handler) {
    // The Class <module-code> hook evaluates template code in its parser.
    if (log.code !== "EVAL" || !log.id?.endsWith("parse-module-code.js")) {
      handler(level, log);
    }
  },
  output: {
    dir: "dist/translator",
    format: "cjs",
    strict: true,
    minify: "dce-only",
  },
});
