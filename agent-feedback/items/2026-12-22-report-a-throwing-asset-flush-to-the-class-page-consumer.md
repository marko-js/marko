---
type: bug
impact: med
effort: low
site: packages/runtime-class/src/core-tags/core/__flush_here_and_after__.js › __flushHereAndAfter__
---

# Report a throwing asset flush to the Class page's consumer

When a Class page streams its first chunk before its head or body rendered, the assets are written from the `___toString` listener, which the buffered writer runs on its own timer. If the bundler's asset runtime throws there, for example for an id its manifest does not have, the error escapes `page.render()` and `page.stream()` and ends the Node process, even though the consumer catches. Direction: catch in the reserved callbacks, call `out.error(err)`, and mark the flush as failed on the shared global so that the detached writer does not run it again.

Check: `withPageAssets("page", template, () => { throw new Error("x") })` with a template of `<!doctype html><html><await(input.p)><@then><body/></@then></await></html>`, iterated inside `try`/`catch` with a `p` that resolves after 30ms, exits the process with code 1.
