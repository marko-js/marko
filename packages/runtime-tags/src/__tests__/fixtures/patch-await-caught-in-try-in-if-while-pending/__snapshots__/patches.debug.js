// PATCH
{
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-caught-in-try-in-if-while-pending/template.marko_0_input_promise#4/subscribers": "input_promise"
}
(_.a.f("b"), 0)

// PATCH
{
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-caught-in-try-in-if-while-pending/template.marko_0_input_promise#4/subscribers": "input_promise"
}
(_.a.f("c"), 0)

// PATCH
{
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-caught-in-try-in-if-while-pending/template.marko_0_input_promise#4/subscribers": "input_promise"
}
(_.a.f("d"), 0)
