// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/shell#6 !;b%;<!><!><!>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/shell#6", {
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/fill/x#7": !0
    }
  }],
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/setup/input_outer#3": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "x",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/subscribers/input_label#5": "input_label"
}
(_.a.f(1), 0)
;BAE

// PATCH
{
  "PatchBranch:#text/0": 0,
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/setup/input_outer#3": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko/subscribers/input_label#5": "input_label"
}
(_.a.f(1), 0)
