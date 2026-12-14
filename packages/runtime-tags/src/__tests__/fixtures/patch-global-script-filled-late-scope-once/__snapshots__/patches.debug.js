// PATCH
{
  "$global:": {
    brand: "q"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_1_input_promise#0:4/setup": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "2",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "r"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_1_input_promise#0:4/setup": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "3",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "s"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_1_input_promise#0:4/setup": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "4",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-late-scope-once/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)
