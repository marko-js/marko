---
marko: patch
---

Support `template.render(input).pipe(stream)`, as in Marko 6. Until now it threw, and only `template.stream(input).pipe(stream)` worked.
