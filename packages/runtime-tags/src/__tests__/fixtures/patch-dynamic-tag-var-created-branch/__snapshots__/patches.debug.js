// PATCH
[`^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/tags/one.marko,<i>one</i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/template.marko/shell#1;b1bD ;<!><!><p> </p>`]
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/template.marko/shell#1", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/tags/one.marko",
    "PatchText:#text/2": "b!"
  }]
}
;CQk

// PATCH holding CQk
`^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/tags/two.marko,<b>two</b>`
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/template.marko/shell#1", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/tags/two.marko",
    "PatchText:#text/2": "c?"
  }]
}
;CQs

// PATCH holding CQs
{
  "PatchBranch:#main/0": 0
}

// PATCH holding CQs
{
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/template.marko/shell#1", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-created-branch/tags/two.marko",
    "PatchText:#text/2": "e?"
  }]
}
