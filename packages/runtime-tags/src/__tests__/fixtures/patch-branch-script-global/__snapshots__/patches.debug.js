// PATCH
{
  "$global:": {
    brand: "Marko"
  },
  "PatchText:#text/0": "Marko",
  "PatchBranch:#text/1": 0
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-global/template.marko/shell#2 !packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-global/template.marko/effect#0,<p>promo</p>`
{
  "$global:": {
    brand: "Fresh"
  },
  "PatchText:#text/0": "Fresh",
  "PatchBranch:#text/1": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-global/template.marko/shell#2"
}
;BAE

// PATCH holding BAE
{
  "$global:": {
    brand: "Patch"
  },
  "PatchText:#text/0": "Patch",
  "PatchBranch:#text/1": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-script-global/template.marko/shell#2"
}
