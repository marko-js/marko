---
"@marko/runtime-tags": patch
---

Shrink server code where a section's resume markers or its scope write already test a guard: the server no longer writes a `_resume_branch` call that could never run, nor tests a scope value's or closure subscription's guard again inside a scope write that tests it.
