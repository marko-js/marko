// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-input/template.marko/shell#1,<p>promo</p>`
{
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-input/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-input/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "b"
}
;BAE

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": 0,
  "PatchMarkedWrite:input_value": "c"
}

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-input/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-input/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "d"
}
