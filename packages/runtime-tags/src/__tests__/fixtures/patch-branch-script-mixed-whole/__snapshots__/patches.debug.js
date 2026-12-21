// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/shell#1,<p>promo</p>`
{
  "$global:": {
    brand: "Marko"
  },
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "b"
}
;BAE

// PATCH holding BAE
{
  "$global:": {
    brand: "Marko"
  },
  "PatchText:#text/0": "Store!",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "b"
}

// PATCH holding BAE
{
  "$global:": {
    brand: "Fresh"
  },
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "b"
}

// PATCH holding BAE
{
  "$global:": {
    brand: "Patch"
  },
  "PatchText:#text/0": "Store",
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/shell#1", {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-mixed-whole/template.marko/effect/input_value#0"
  }],
  "PatchMarkedWrite:input_value": "c"
}
