---
type: bug
impact: low
effort: med
site: packages/runtime-tags/src/dom/control-flow.ts › _await_promise
---

# Render an `<await>` body once when its promise is replaced while pending

On the client, an `<await>` whose promise is replaced before the first one settles renders its body with the superseded value, then the latest, and runs the body's effect twice, both times with the latest value. The extra render and effect do nothing the latest one does not, and an effect with side effects (a request, a subscription) repeats it. Direction: find where `awaitPromise` lets the superseded value's settle reach the body, and keep only the latest value's render and effect.

Check: a fixture with `<let/n=0/><button onClick() { n++ }>inc</button><await|x|=Promise.resolve(n)><p>${x}</p><script>console.log("await", x)</script></await>` and steps `[{}, click, wait, wait]` logs `LOG "await" 1` twice in one update of its client render. Two more repros, left out of the fixtures so none pins the double render as passing:

- `<let/n=0/><button.open onClick() { n++ }>inc</button><await|x|=Promise.resolve(n)><p>${input.label}:${x}</p></await>` with steps `[{ label: "a" }, { label: "b" }, clickOpen, wait, wait]`: the client render writes the body's text `0` and then `1` in one update.
- The same `<await>` inside `<if=input.show>`, its body holding a lazy child (`import Lazy from "./lazy.marko" with { load: "render" }`, `<Lazy label=input.label + x/>`) and `<script>console.log("await", x)</script>`, with steps `[{ show: false, label: "a" }, { show: true, label: "b" }, clickOpen, wait, wait]`: the effect logs twice.

Once fixed, add both as fixtures (`await-state-server-read`, `await-state-created-if-lazy-child`).
