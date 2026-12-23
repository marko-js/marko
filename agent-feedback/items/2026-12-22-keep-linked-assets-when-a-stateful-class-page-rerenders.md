---
type: bug
impact: low
effort: med
site: packages/runtime-class/src/runtime/vdom/morphdom/index.js › morphdom
---

# Keep linked assets when a stateful Class page rerenders its own head

When a Class page's root component has state and renders `<html>` itself, its first client update removes the `<link>` and `<script>` tags that `flushHead` wrote into the head, because they are not in the browser render. The page loses its styles. With no `<head>` in the template, the whole implied head is removed. State in a child component is not affected. Direction: leave nodes in the head that the server's asset flush wrote, or warn under `MARKO_DEBUG` when a component that rerenders owns `<head>`.

Check: build `class { onCreate() { this.state = { n: 0 } } go() { this.state.n++ } }` with `<!doctype html><html><head><title>t</title></head><body><button.x on-click("go")>${state.n}</button></body></html>` and a `style` block through `@marko/vite`, click the button, and `document.querySelector("head link")` is null.
