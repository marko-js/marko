---
type: bug
impact: med
effort: low
site: packages/runtime-tags/src/translator/visitors/import-declaration.ts › analyze
---

# Link a child's assets when a template imports it both eagerly and with `load`

A `load` import adds its child to `programExtra.loadImports` whatever else imports that child, and `util/entry-builder.ts` › `visit` then skips the child's assets and everything below it as lazy. A template that also imports the same child without `load` renders it eagerly, so the page's client entry leaves out the child's styles until its load entry arrives, in either import order. Record the child as lazy only when every import of it has `load`, as `runtime-class/src/translator/visitors.js` › `analyze.ImportDeclaration` does.

Check: with `linkAssets`, compile `import Child from "./child.marko"\nimport Lazy from "./child.marko" with { load: "render" }\n<Child/>\n<Lazy/>` with `output: "hydrate"`, where `child.marko` holds a `<style>`: the entry imports no css for the child, though the same page without the `load` import does.

The eager use can also be in another template. `barrel.marko` holding `export { default as Card } from "./tags/child.marko"` and a `load` import of the same child marks it lazy for every template that reaches it through the barrel, so a page that renders the re-exported `Card` gets no styles for it either. A fix in `analyze` alone misses this: `visit` has to skip a child only when no eager import or re-export reaches it.

Check: with `barrel.marko` as `export { default as Card } from "./tags/child.marko"\nimport Lazy from "./tags/child.marko" with { load: "render" }\n<Lazy/>` and `page.marko` as `import { Card } from "./barrel.marko"\n<Card/>`, the client entry of `page.marko` has no side effect import for the css `child.marko` imports, though it has one when the barrel drops its `load` import.
