---
"@marko/runtime-tags": patch
---

Fix calls to imported functions after the browser resumes a page when a `.marko` file imports a function and then re-exports it with `export { fn }`.
