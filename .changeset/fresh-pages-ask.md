---
"marko": patch
---

A page or hydrate entry now asks its own compile's `resolveVirtualDependency` for what its cached templates depend on, instead of that of an earlier compile sharing its cache.
