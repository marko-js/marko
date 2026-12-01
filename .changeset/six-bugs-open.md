---
"@marko/runtime-tags": patch
---

Calling a method of a rest (`rest.hasOwnProperty("id")`, `rest.format()`, `others[0]()`) calls it on the rest, as JavaScript does: the server render no longer throws a `ReferenceError`, and the client no longer calls it on the value the rest is taken from.
