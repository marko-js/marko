// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-local-global-join/tags/child.marko/shell#0;D ;<p> </p>`
{
  "$global:": {
    g: "H"
  },
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-branch-local-global-join/tags/child.marko/shell#0", {
      "PatchMarkedWrite:c": "H!",
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-branch-local-global-join/tags/child.marko/setup/input_a+input_b+c#4": "c ^input_b"
    }],
    "PatchMarkedWrite:input_b": "r"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": [_.a, {
      "PatchText:#text/0": "srH!"
    }]
  }
}
;BgE

// PATCH holding BgE
{
  "$global:": {
    g: "I"
  },
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-branch-local-global-join/tags/child.marko/shell#0", {
      "PatchMarkedWrite:c": "I!",
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-branch-local-global-join/tags/child.marko/setup/input_a+input_b+c#4": "c ^input_b"
    }],
    "PatchMarkedWrite:input_b": "t"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": [_.a, {
      "PatchText:#text/0": "utI!"
    }]
  }
}
