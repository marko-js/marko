// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/content#0 PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/shell#6`, `packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/shell#6;/D lD l&;<span> </span><b> </b>`]
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/content#0", {
    "PatchText:#text/0": "M",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/subscribe/input_promise#1"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "B",
        "PatchText:#text/1": "M"
      },
      "PatchSetup:": {
        "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/subscribe/input_label#2"
      }
    }
  }],
  "PatchMarkedWrite:input_promise": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/subscribers/input_promise#5": "input_promise",
  "PatchMarkedWrite:input_label": "M",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-await-in-created-catch-child-computes-on-value/template.marko/subscribers/input_label#7": "input_label"
}
(_.a.f(_.a = {
  ok: !0,
  name: "b",
  items: ["i"]
}), 0)
;CwwC
