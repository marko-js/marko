---
"@marko/runtime-tags": patch
---

The modules a lazily loaded tag from another package loads through are placed beside its template, as a registered export's are, rather than named by the package, where no such file resolves.
