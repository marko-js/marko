---
"@marko/compiler": patch
---

With `modules: "cjs"`, write `exports.__esModule = true` only when the template has an export, as Babel did, so a hydrate entry no longer writes to `exports`.
