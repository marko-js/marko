---
"@marko/compiler": patch
---

The compile cache keeps a small record of each template instead of the whole Babel file it was analyzed as, and Babel's path and scope caches are cleared whenever no compile is running. A long-running process such as a dev server kept both for every compile, which used more memory and made each full garbage collection slower. `loadFileForTag` and `loadFileForImport` from `@marko/compiler/babel-utils` now return that record, which has no `path`, `scope` or `hub`: only the template's `filename`, `code`, `ast` and `metadata`, and whether it is still `analyzing`. Upgrade `marko` and `@marko/runtime-tags` together with `@marko/compiler`, as earlier versions of them read the Babel file.

A template one compile loads through another, such as by following a re-export, now always reads the file system of that compile, not that of an earlier compile sharing its cache. A template whose translate throws is analyzed again on its next compile, so that compile reads nothing the failed one left on the cached analysis.
