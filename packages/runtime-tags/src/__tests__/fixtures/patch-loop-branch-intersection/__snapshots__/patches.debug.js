// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/shell#6 packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/subscribe/count#2;D ;<p> </p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/shell#4;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/shell#4", "a", {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/shell#6", {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/setup/input_suffix+count#8": _.b = "^^input_suffix"
    }]
  }, "b", {
    "PatchBranch:#text/0": [_.a, {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/setup/input_suffix+count#8": _.b
    }]
  }],
  "PatchMarkedWrite:input_suffix": "y"
}
;BwY

// PATCH holding BwY
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-branch-intersection/template.marko/shell#4", "a", {
    "PatchBranch:#text/0": 0
  }, "b", {
    "PatchBranch:#text/0": 0
  }],
  "PatchMarkedWrite:input_suffix": "z"
}
