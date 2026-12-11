// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_1*content PatchAwaitBody:#text/1=packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_3*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_3*content;D%c%;<b><!>:<!></b>`]
{
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "L",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_1_input_data#0:3/subscribe"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "L",
      "PatchText:#text/1": "l"
    }
  },
  "PatchMarkedWrite:input_data": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_0_input_data#3/subscribers": "input_data"
}
(_.a.f("l"), 0)
;CQo

// PATCH holding CQo
{
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "M",
    "PatchPending:#text/1": 1,
    "PatchSetup:": {
      "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_1_input_data#0:3/subscribe"
    },
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "M",
      "PatchText:#text/1": "m"
    }
  },
  "PatchMarkedWrite:input_data": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-caught-await-of-outside-value-updates/template.marko_0_input_data#3/subscribers": "input_data"
}
(_.a.f("m"), 0)
