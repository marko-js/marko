// PATCH
{
  "$global:": {
    brand: "b"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/setup/input_promise#4": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "2",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/subscribers/input_label#7": "input_label"
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "c"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/setup/input_promise#4": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "2",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/subscribers/input_label#7": "input_label"
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "c"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/setup/input_promise#4": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "3",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-script-filled-held-await-once/template.marko/subscribers/input_label#7": "input_label"
}
(_.a.f(1), 0)
