import fs from "fs";
import { createRequire } from "module";

import babelTraverseCode from "./types/babel-traverse";

const require = createRequire(import.meta.url);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/traverse.d.ts", babelTraverseCode);
fs.copyFileSync(
  require.resolve("@babel/types/lib/index.d.ts"),
  "dist/types.d.ts",
);

// `@marko/compiler/types` is the compiler's own `@babel/types`. ESM imports get
// `types.mjs`, naming each export, which Node can't see on the CommonJS object.
const babelTypes = require("@babel/types");
const names = Object.keys(babelTypes);
// Names a binding can't take (`import`, `super`), exported under an alias instead.
const reserved = names.filter((name) => !babelTypes.isValidIdentifier(name));
fs.writeFileSync(
  "dist/types.js",
  `"use strict";

// Inherited, so a bundler's namespace interop, which copies own properties, copies none.
module.exports = Object.create(require("@marko/compiler/internal/babel").types);
`,
);
fs.writeFileSync(
  "dist/types.mjs",
  `import types from "./types.js";

export const {
${names
  .map((name) =>
    reserved.includes(name) ? `  ${name}: $${name},` : `  ${name},`,
  )
  .join("\n")}
} = types;
export { ${reserved.map((name) => `$${name} as ${name}`).join(", ")} };
`,
);
