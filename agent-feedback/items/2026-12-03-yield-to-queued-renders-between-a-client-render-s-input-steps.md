---
type: dx
impact: low
effort: low
site: packages/runtime-tags/src/__tests__/main.test.ts › runSteps
---

# Yield to queued renders between a client render's input steps

`runSteps` hands each input step to `onInput` without awaiting it, so back-to-back input steps run in one task. A render an effect queues, such as a `<script>` calling a function that writes its caller's `<let>`, reaches a client render's log only after a `wait` or a function step, so `render-csr.debug.md` can show that `<let>` at its initial value through every input, and a fixture needs a `wait` after each input to show the write. Direction: `await` the input step in `runSteps`, which yields a microtask so the queued render lands in the next step's log; with it, every existing snapshot of the suite stays as it is.

Check: remove the `wait` steps from `child-effect-server-chosen-bound-fn` and its client render logs `<p>none</p>` through all three inputs; change `opts.onInput(update)` to `await opts.onInput(update)` in `runSteps` and it logs `UPDATE: p::text "none" => "b2"` at the third.
