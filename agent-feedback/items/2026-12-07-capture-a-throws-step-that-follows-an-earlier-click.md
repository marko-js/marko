---
type: dx
impact: low
effort: low
site: packages/runtime-tags/src/__tests__/main.test.ts › runSteps
---

# Capture a `throws` step's error when an earlier step already scheduled a flush

A `throws(step)` passes only if the error reaches the window's `error` event, which it does when the step's own microtask flush throws. `dom/schedule.ts › schedule` queues that microtask only while no flush is scheduled, and after one click the trailing flush (a frame, then a message) is still pending: a second click's render waits for `runSteps`' own `run()`, whose throw fails the test instead of being logged. So a fixture cannot put a throwing click after any other click. `runSteps` could record what a `throws` step's `run()` calls throw, as the tracker's listener does, or settle the trailing flush before each step.

Check: a scratch fixture with the template `<let/count=0/><let/fail=false/><button.count onClick() { count++ }>${count}</button><button.fail onClick() { fail = true }>fail</button><span>${fail ? boom() : "ok"}</span>` (`boom` a `static function` that throws `new Error("boom")`) and the steps `[{}, clickCount, throws(clickFail)]` fails with `Error: boom` in debug ssr, debug csr and optimize ssr; with `[{}, throws(clickFail), clickCount]` it passes.
