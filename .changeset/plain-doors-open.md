---
"@marko/compiler": minor
---

With the `Project` and `Compiler` APIs, which the latest Vite, webpack, Rollup, Jest and Lasso integrations use, a tag in a tag directory is always named by its own directory. `name` in its `marko-tag.json` can no longer rename it: rename the directory instead, as the error for using such a tag says. The older `taglib` API still renames tags.

Looking up a tag by name no longer reads the `marko-tag.json` of every other tag, which about halves the time it takes in an app with large component libraries. A copy left beside a Class API tag, such as `marko-tag.json.bak`, is no longer read as its definition.
