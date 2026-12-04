---
"@marko/runtime-tags": patch
---

Fix a tag variable read by a function in its own tag's input, such as `<let/a={ v: b, self: () => a }/>`. The value no longer depends on itself, so the client no longer throws `Cannot access … before initialization` or leaves the value unset. Reading the variable outside a function in its own tag's name, arguments, spread attributes or attribute tags is now a compile error, as it already was in an attribute.
