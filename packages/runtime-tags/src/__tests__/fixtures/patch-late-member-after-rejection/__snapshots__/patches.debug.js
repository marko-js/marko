// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_3*shell !;b%;<!><!><!>`
{
  "PatchBranch:#text/0": [{
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_3_x#1/fill": !0
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_3*shell"],
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_1_input_outer#0:6/setup": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "x",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_0_input_label#7/subscribers": "input_label"
}
(_.a.f(1), 0)
;BAE

// PATCH
{
  "PatchBranch:#text/0": 0,
  "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_1_input_outer#0:6/setup": "input_outer",
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-after-rejection/template.marko_0_input_label#7/subscribers": "input_label"
}
(_.a.f(1), 0)
