// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/shell#0;D ;<p> </p>`
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/setup/input_a#2": "input_a",
    "PatchMarkedWrite:input_a": "b"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/shell#0", {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/setup/input_b+input_a#3": "^input_b"
    }],
    "PatchMarkedWrite:input_b": "q"
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/setup/input_a#2": "input_a",
    "PatchMarkedWrite:input_a": "c"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": 0,
    "PatchMarkedWrite:input_b": ""
  }
}

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/setup/input_a#2": "input_a",
    "PatchMarkedWrite:input_a": "d"
  },
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/shell#0", {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-join-member-opens-branch/tags/child.marko/setup/input_b+input_a#3": "^input_b"
    }],
    "PatchMarkedWrite:input_b": "r"
  }
}
