import path from "node:path";

import { build } from "rolldown";

await build({
  cwd: path.join(import.meta.dirname, ".."),
  input: "src/translator/index.js",
  platform: "node",
  external: [/^[^./]/],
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
