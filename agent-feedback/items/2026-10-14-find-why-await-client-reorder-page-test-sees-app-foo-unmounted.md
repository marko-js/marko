---
type: dx
impact: low
effort: med
site: packages/runtime-class/test/components-pages/fixtures/init-components-immediate-await-client-reorder/tests.js › should initialize components before ready
---

# Preserve page errors when the client-reorder test sees an unmounted component

The inline script in the reordered `<@then>` occasionally sees `window.fooComponent` unset. The page harness in `components-pages/index.test.js` ignores `browser.error`, so an exception in the page's `$MC` script could go unnoticed. Check the order of `DOMContentLoaded` events from the initial JSDOM document and the harness's `document.close()`, then surface `browser.error` with the rendered HTML.

Check by repeating `pnpm test` from the repository root. The first assertion on `window.afterInitComponents_foo` failed once in 39 runs on a 16-core machine, immediately after `dom-events`. The failure did not recur in 900 in-process renders, 16 concurrent copies of the worker, tests at every `MARKO_TEST_SKIPPED` handoff, or 16 pairs of concurrent full runs.
