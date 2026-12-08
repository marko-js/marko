---
type: perf
impact: low
effort: low
site: packages/runtime-tags/src/translator/util/signals.ts › replaceRegisteredFunctionNode
---

# Hoist a function that reads no scope whether or not it is registered

Only a registered function is hoisted to a module-level declaration (`replaceRegisteredFunctionNode`, `writeRegisteredFns`). A function that reads no scope and that no client code reads stays where it is written, so the server makes a closure for it on every render, once per row where a loop holds it, and the client's debug output on every creation of its branch. Hoist every function that reads no scope, registered or not, as a registered one already is.

Check: `packages/runtime-tags/src/__tests__/fixtures/created-let-initial-value-calls-fn-client-input/__snapshots__/html.bundle.js` holds `const f = (v) => v;` inside the render function; a registered scope-free function there is one module-level `function $f(v)`.
