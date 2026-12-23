---
"@marko/runtime-tags": patch
---

Compile a template that reads an attribute from a rest that leaves it out, such as `<tile ...rest/>` after `<const/{ name, ...rest }=input/>` where the tile reads `name`, and keep that attribute `undefined` in the browser.
