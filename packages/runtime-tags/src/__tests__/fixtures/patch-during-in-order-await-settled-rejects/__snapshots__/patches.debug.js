// PATCH
{
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-during-in-order-await-settled-rejects/template.marko/subscribers/input_promise#5": "input_promise"
}
(_.a.f("b"), 0)
