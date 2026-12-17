---
"@marko/compiler": patch
---

Fix incorrect cache reuse when different templates share an optimized ID. Compiling a template inside a plugin now preserves the outer compile’s options, and clearing the cache in a hook no longer hides the original translation error.
