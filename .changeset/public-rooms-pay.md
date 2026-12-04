---
"@marko/runtime-tags": patch
---

Render an `<await>` body once when its promise is replaced while pending: a superseded promise that settles before the flush replacing it no longer renders the body with its value, runs the body's effects twice, or renders `@catch` in place of the value that replaced it.
