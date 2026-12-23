---
"@marko/compiler": minor
"marko": patch
---

Let a tag library give a function as the `code` of a dependency it adds to a template's metadata. It is called with the module format (`modules`) of each output, which is not known yet when `@marko/compiler/core` migrates a template.
