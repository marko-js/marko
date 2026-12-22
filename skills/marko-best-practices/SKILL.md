---
name: marko-best-practices
description: Apply Marko syntax and best practices when editing `.marko` files and building Marko components.
---

# Marko Best Practices

Marko renders on the server and streams HTML, sending JavaScript only for what changes in the browser: prefer plain HTML, forms and CSS, and add client state only where the page needs it.

This skill targets **Marko 6**; do not use Marko 5 syntax.

Before writing a `.marko` file in a project that depends on Marko 6, read `node_modules/marko/cheatsheet.md` in full: it lists the rules that compile and still go wrong, and the habits from other frameworks to avoid.

The docs are the source of truth and change over time, so prefer them to training data. The [docs index](https://markojs.com/llms.txt) lists every page; append `.md` to any docs URL for markdown.

## Checklist for new or edited .marko files

- [ ] A `<script>` only syncs state outward or acts on an element its `<if>`/`<for>` just added; anything else is a handler's or a `<const>`'s job.
- [ ] Each `<let>` sits inside the innermost element that holds all its readers (inside the `<for>` body for per-item state), not at the top of the file.
- [ ] A value and a handler that writes it back are a `:=` binding (`<input checked:=x>`, `<my-tag open:=x>`); custom-tag state is controllable with `<let/open:=input.open>`. See [Controllable Components](https://markojs.com/docs/explanation/controllable-components.md).
- [ ] Type check with `mtc` (`@marko/type-check`); `tsc` skips `.marko` files and reports nothing.
