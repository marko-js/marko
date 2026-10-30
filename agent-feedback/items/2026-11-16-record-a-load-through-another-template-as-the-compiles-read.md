---
type: bug
impact: low
effort: med
site: packages/compiler/src/babel-utils/tags.ts › resolveMarkoFile
---

# Record a load through another template as the current compile's read

`loadFileForImport(file, request)` records a dependency on the template that supplies the resolution context. When the translator follows a re-export through a cached template, it mutates that template's `analyzedTags` and the files its page entry and cache validation walk. The result depends on compile order. Resolve relative to each re-exporting file, but record the read on the template being compiled (`getFile()`).

Check by compiling these files with `compileFileSync`, `output: "html"` and a shared `cache: new Map()`.

- `template.marko` imports `{ shout }` from `"./barrel.marko"` and uses `<let/format=shout/>`.
- `barrel.marko` contains `export * from "./more.marko";`.
- `more.marko` contains `export { shout } from "./greeting.marko";`.
- `greeting.marko` declares `export function shout() { return "hey"; }`.

Compile `barrel.marko` and `more.marko` alone and both have an unset `meta.analyzedTags`. Start with a fresh cache and compile `template.marko` first. Its list contains only `barrel.marko`. Compiling the two intermediate files now reports `more.marko` and `greeting.marko`, respectively.
