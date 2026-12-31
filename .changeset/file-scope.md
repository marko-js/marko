---
"@marko/compiler": patch
---

Provide `file.scope` to tag hooks compiled through `@marko/compiler/core`, as Babel does. `importDefault` and `importNamed` from `@marko/babel-utils` before 6.6.4 read it, so tags using them failed to compile with `@marko/vite` 7 and `@marko/webpack` 11.
