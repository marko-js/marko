---
"@marko/compiler": minor
"@marko/runtime-tags": minor
---

Add the experimental `patches` compiler option for persisted pages. Enable it in Marko Run to update the current page as the server streams a navigation or form response. Components that stay on the page keep their state, focus and event handlers. A submitted form resets when its content arrives. Uncontrolled fields take the new defaults and controlled fields follow their bound values.

Use Marko Run with Tags API templates to try this feature. Patch builds reject Class API templates and legacy taglib renderers. The integration entry points `@marko/runtime-tags/dom/patch` and `@marko/runtime-tags/html/patch` may change in any release during the experiment.

Rebuild the server and client together, even with patches disabled. The compiler now percent-encodes `=` and `!` in template IDs because they delimit entries in the patch protocol. This affects paths containing either character and the optimized IDs derived from them.
