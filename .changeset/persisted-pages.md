---
"@marko/runtime-tags": minor
---

Experimental: persisted pages. A template compiled with the `patches` option answers a navigation with a patch render: a stream of flushes that update the live page in place, so its state, focus and handlers survive. A patch updates values and creates content from data, and reuses client code only where the page already bundles it. It never resends a shell the page holds. A form that a submit's patch submitted resets after the flush that brings its content, as a document's stream would: its uncontrolled fields show the new page's values, and fields bound to state keep what they show.

While patches are experimental, Marko Run's `patches` option is the supported way to use them. The protocol's entry points, `@marko/runtime-tags/dom/patch` and `@marko/runtime-tags/html/patch`, serve that integration and may change in any release.

A patch build compiles Tags API templates only: a Class API template, or a legacy taglib `renderer` tag, is a compile error. Builds without `patches` compile as before, apart from the template id change in `@marko/compiler`.
