// PATCH
{
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-in-order-if/template.marko_1_input_outer#0:4/setup": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-in-order-if/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)
