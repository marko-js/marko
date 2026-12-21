// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/shell#3;D ;<p> </p>`
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#4": "input_a",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#6": "input_a",
    "PatchMarkedWrite:input_a": "y"
  },
  "PatchChild:#childScope/1": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/shell#3", {
      "PatchText:#text/0": "yu"
    }],
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#6": "input_a",
    "PatchMarkedWrite:input_a": "y"
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#4": "input_a",
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#6": "input_a",
    "PatchMarkedWrite:input_a": "z"
  },
  "PatchChild:#childScope/1": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/shell#3", {
      "PatchText:#text/0": "zu"
    }, {
      "PatchText:#text/0": "zv"
    }],
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-join-state-items-filled-member/tags/child.marko/setup/input_a#6": "input_a",
    "PatchMarkedWrite:input_a": "z"
  }
}
