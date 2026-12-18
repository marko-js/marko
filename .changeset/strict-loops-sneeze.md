---
"marko": patch
---

Use separate Class renderers for HTML and DOM output. Move DOM reconciliation into the virtual DOM builder so pages that only hydrate split Class components can skip the reconciliation code and virtual node classes.
