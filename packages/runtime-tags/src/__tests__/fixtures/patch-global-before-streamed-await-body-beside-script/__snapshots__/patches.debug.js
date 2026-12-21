// PATCH
{
  "$global:": {
    brand: "q"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-before-streamed-await-body-beside-script/template.marko/setup/input_promise#3": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))()
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "r"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-before-streamed-await-body-beside-script/template.marko/setup/input_promise#3": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))()
}
(_.a.f(1), 0)

// PATCH
{
  "$global:": {
    brand: "s"
  },
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-before-streamed-await-body-beside-script/template.marko/setup/input_promise#3": "input_promise",
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))()
}
(_.a.f(1), 0)
