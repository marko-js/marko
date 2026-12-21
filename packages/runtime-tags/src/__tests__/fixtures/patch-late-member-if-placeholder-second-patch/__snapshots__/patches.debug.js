// PATCH
{
  "PatchMarkedWrite:input_outer": (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko/subscribers/input_outer#6": "input_outer",
  "PatchMarkedWrite:input_label": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko/subscribers/input_label#8": "input_label"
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
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko/subscribers/input_outer#6": "input_outer",
  "PatchMarkedWrite:input_label": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-late-member-if-placeholder-second-patch/template.marko/subscribers/input_label#8": "input_label"
}
(_.a.f(1), 0)
