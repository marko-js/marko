---
"@marko/compiler": minor
"@marko/runtime-tags": patch
---

Removed the `getTemplateId` compiler option. Remove the callback from compiler configuration and use `meta.id` from the compile result. For compact IDs, pass the same ordered `optimizeKnownTemplates` list to both optimized builds.

The Tags translator now numbers registrations during analysis so independent HTML and browser builds agree. The `getTemplateId(config, request, index?)` helper in `@marko/compiler/babel-utils` now accepts an optional numeric index. Replace a boolean first argument with `{ optimize }` and string registration keys with zero-based indexes assigned by the translator per template. Upgrade the compiler and Tags translator together and rebuild both outputs.

An empty `<@catch/>` now handles client errors after resume even when the browser bundle omits the original try body.
