// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_1*content PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_2*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_2*content;/D lD l&;<span> </span><b> </b>`]
{
  "PatchCatch:#text/0": [{
    "PatchText:#text/0": "M",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_1_input_promise#0:3/subscribe"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "B",
        "PatchText:#text/1": "M"
      },
      "PatchSetup:": {
        "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_2_input_label#0:4/subscribe": 0
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_1*content"],
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_0_input_promise#3/subscribers": "input_promise",
  "PatchMarkedWrite:input_label": "M",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko_0_input_label#4/subscribers": "input_label"
}
(_.a.f(_.a = {
  ok: !0,
  name: "b",
  items: ["i"]
}), 0)
;CwwC
