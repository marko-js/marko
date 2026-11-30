---
"@marko/runtime-tags": patch
---

The translator keeps each analysis's and output's state on the analysis or output it belongs to, instead of in module-level WeakMaps whose entries for finished compiles slowed garbage collection in long-running processes such as dev servers.
