---
"@marko/runtime-tags": patch
"@marko/compiler": patch
---

Compile named imports of re-exported templates as known tags when the importing file can resolve the template directly. This includes both `export { default as Tag } from "./tag.marko"` and `import Tag from "./tag.marko"; export { Tag }`.
