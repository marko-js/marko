---
type: dx
impact: low
effort: med
site: packages/runtime-class/test/components-pages/fixtures/init-components-immediate-await-client-reorder/tests.js › should initialize components before ready
---

# Find why the immediate-await client-reorder page test intermittently sees `app-foo` unmounted

In one of 39 full runs on a 16-core machine, the inline script inside the reordered `<@then>` saw `window.fooComponent` unset. The first assertion, `expect(window.afterInitComponents_foo != null).to.equal(true)`, failed immediately after the `dom-events` fixture.

The page harness in `components-pages/index.test.js` ignores `browser.error`, so an exception in the page's `$MC` script could go unnoticed. The harness TODO points to duplicate `DOMContentLoaded` events. In `test/__util__/jsdom-require`, `createBrowser` creates a JSDOM instance that closes its empty document. The harness calls `document.close()` again. Check the event order and report `browser.error` with the rendered HTML so the next failure preserves the cause.

The server emitted the initialization script first even when the event loop was blocked past the data provider's 20 ms timer. The failure did not recur in 900 in-process renders, 16 concurrent copies of the worker, tests at every `MARKO_TEST_SKIPPED` handoff, or 16 pairs of concurrent full runs.

Check by repeating `pnpm test` from the repository root. The isolated case passes under `pnpm test -- --grep "init-components-immediate-await-client-reorder"`.
