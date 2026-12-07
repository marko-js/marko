---
"@marko/runtime-tags": patch
---

Fix a `<try>` keeping its `@placeholder` up for good when a lazy tag under it is removed before it inserts, or throws to a nearer `@catch` as it does.
