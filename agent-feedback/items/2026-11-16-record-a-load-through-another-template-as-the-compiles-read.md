---
type: bug
impact: low
effort: med
site: packages/compiler/src/babel-utils/tags.ts › loadFileForImport
---

# Keep imports resolved through a cached template on the current compile

`loadFileForImport` accepts a cached `TemplateFile` as the owner of a read. A translator following a re-export with `loadFileForImport(barrel, source)` mutates the cached barrel's dependencies and leaves the file it read out of the current template's analysis. This makes the dependencies reported to a bundler depend on compile order. Reserve the first argument for the active file and use the third argument for the template that resolves the request.

Check with the translator in `packages/compiler/test/core.test.js` that checks each template's lookup. Add an empty `inner/tag.marko` and call `loadFileForImport(child, "./tag.marko")` while analyzing the page, after loading `inner/child.marko`. Inspect `getAnalyzedFiles` for both files. Only the child lists `inner/tag.marko`, even though its own analysis loaded nothing.
