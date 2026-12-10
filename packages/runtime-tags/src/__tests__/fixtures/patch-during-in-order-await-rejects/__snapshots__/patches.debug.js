// PATCH
{
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-during-in-order-await-rejects/template.marko_0_input_promise#4/subscribers": "input_promise"
}
