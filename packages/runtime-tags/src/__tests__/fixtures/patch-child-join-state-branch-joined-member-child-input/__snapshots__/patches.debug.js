// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/shell#1;D ;<p> </p>`
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/setup/input_a#2": "input_a",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/setup/input_a+input_d#0": "input_a",
    "PatchMarkedWrite:input_a": "y"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/shell#1", {
      "PatchText:#text/0": "yq"
    }],
    "PatchChild:#childScope/1": {
      "PatchText:#text/0": "y-q"
    }
  }
}
;CAI

// PATCH holding CAI
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/setup/input_a#2": "input_a",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/setup/input_a+input_d#0": "input_a",
    "PatchMarkedWrite:input_a": "z"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-join-state-branch-joined-member-child-input/tags/child.marko/shell#1", {
      "PatchText:#text/0": "zr"
    }],
    "PatchChild:#childScope/1": {
      "PatchText:#text/0": "z-r"
    }
  }
}
