// PATCH
{
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-in-order-if/template.marko/setup/input_outer#3": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-in-order-if/template.marko/subscribers/input_label#5": "input_label"
}
(_.a.f(1), 0)
