---
type: bug
impact: med
effort: high
site: packages/runtime-tags/src/html/control-flow.ts › _show_start
---

# Keep a server-hidden `<show>`'s form fields out of its form

A hidden `<show>` detaches its body on the client (`dom/control-flow.ts` › `_show`), so fields inside it neither submit nor block validation. On the server `_show_start` writes the body inside `<t hidden>` instead, which only hides it: its fields stay in the form, are submitted, and a `required` one blocks submission. That lasts until the client shows the body and hides it again, and for good without JavaScript. So `<form><let/separate=false><input type="checkbox" checked:=separate><show=separate><input name="billing" required></show></form>` cannot be submitted after a server render but can after a client render. A `<template>` wrapper would match the client, since its children sit on `.content` outside the form; it is the container "Give a hidden `<show>` a wrapper legal in table/select insertion contexts" proposes, with the same walker and `<t>`-dissolve work.

Check: a fixture with that template and steps `[{}, report, click, click, report]`, where `report` logs `form.checkValidity()` and `new d.defaultView.FormData(form)`'s keys: before the first click, the `ssr` runs report invalid with `billing` submitted and the `csr` run reports valid with nothing submitted; after both clicks every run reports valid.
