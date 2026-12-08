---
type: bug
impact: med
effort: low
site: packages/runtime-tags/src/translator/util/signals.ts › writeRegisteredFns
---

# Keep a hoisted registered function's own name bound in its body

A registered function that reads no scope is hoisted to a module-level declaration under its generated name: `writeRegisteredFns` builds `function $again() {…}` from the node's params and body, and the html output does the same. A named function expression's own name is dropped there, so a body that refers to itself by it (recursion, or handing itself back) throws `ReferenceError: again is not defined` when it runs, on the server and in the browser. Keep the name bound (`const $again = function again() {…}`) or rename the body's references with the declaration. A function that reads its scope keeps its name inside its factory and is not affected.

Check: a fixture with `<const/get=function again() { return again }/>` and `<button onClick() { get() }>` fails debug ssr, debug csr and optimize ssr at the click with `ReferenceError: again is not defined`; its `dom.bundle.js` holds `function $again() { return again; }`.
