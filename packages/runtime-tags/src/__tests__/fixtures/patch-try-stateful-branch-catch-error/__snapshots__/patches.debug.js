// PATCH
{
  "PatchMarkedWrite:input_title": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-try-stateful-branch-catch-error/template.marko/subscribers/input_title#5": "input_title",
  "PatchMarkedWrite:input_p": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-try-stateful-branch-catch-error/template.marko/subscribers/input_p#7": "input_p"
}
(_.a.r(_.a = new Error("boom two", {
  cause: new Error("cause")
})), 0)
