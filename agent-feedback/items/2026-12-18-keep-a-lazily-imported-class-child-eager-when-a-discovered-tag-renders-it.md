---
type: bug
impact: low
effort: low
site: packages/runtime-class/src/translator/visitors.js › analyze.MarkoTag
---

# Keep a lazily imported Class child eager when a discovered tag also renders it

`analyze.ImportDeclaration` takes a child out of `program.extra.loadImports` only when another import of it has no `load` attribute. A child the same template also renders by its discovered tag name (`<card/>` beside `import Lazy from "./components/card/index.marko" with { load: "render" }`) stays in the set, so `util/add-dependencies.js` › `entryBuilder.visit` skips its styles and browser imports in the page's client entry. Take it out in `analyze.MarkoTag` when a tag without `tagNameLoad` resolves to the same path.

Check: with `linkAssets`, compile such a page with `output: "hydrate"`, where the child has a `style {}` block: the entry imports no css for the child, though the page without the `load` import does.
