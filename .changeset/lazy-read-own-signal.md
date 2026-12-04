---
"@marko/runtime-tags": patch
---

A value that a function reads from its scope slot later, such as a change handler an assignment calls, now renders its current value where its own signal renders it, rather than `undefined`.
