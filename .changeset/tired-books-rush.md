---
"@marko/runtime-tags": patch
---

A key a rest leaves out reads as `undefined` wherever it is read from the rest: picked by a tag variable (`<const/{ a: again }=rest/>`), read through a `<define>` body's rest param, or read from a rest taken inside an `<if>`. The browser read the key from the value the rest was taken from, or rendered nothing, and the server could throw.
