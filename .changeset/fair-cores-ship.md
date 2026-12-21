---
"marko": minor
"@marko/runtime-tags": minor
---

Load translator visitors on demand so editors can discover tags without loading the compilation pipeline. Upgrade the compiler and runtime together. The compiler now loads visitors through the translator's `load` function.

Templates record dependencies on adjacent styles and component files. Class client entries include assets from server-only descendants and register split components inline. Explicit tag imports select the same template as a tag with both a template and a renderer. Each compile returns the lazy modules and function registrations its output imports, with paths relative to their declaring templates.

Each output that imports an inline style passes its CSS and source map to that compile’s `resolveVirtualDependency` hook, even when an earlier output analyzed the template.
