// PATCH
{
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-during-in-order-nested-await-rejects/template.marko_1_input_outer#0:4/setup": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_inner": (p => p = new Promise((f, r) => _.b = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-during-in-order-nested-await-rejects/template.marko_0_input_inner#5/subscribers": "input_inner"
}
(_.a.f("c"), _.b.f("d"), 0)
