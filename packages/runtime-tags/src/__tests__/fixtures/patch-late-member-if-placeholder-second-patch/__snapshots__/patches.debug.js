// PATCH
{
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko_0_input_outer#4/subscribers": "input_outer",
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)

// PATCH
{
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko_0_input_outer#4/subscribers": "input_outer",
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko_0_input_label#5/subscribers": "input_label"
}
(_.a.f(1), 0)
