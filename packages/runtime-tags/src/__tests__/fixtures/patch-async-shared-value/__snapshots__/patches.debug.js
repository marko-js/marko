// PATCH
{
  "PatchChild:#childScope/0": {
    "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-async-shared-value/child.marko/effect/input_name+input_item#0",
    "PatchMarkedWrite:input_item": _.b = {
      label: "b"
    }
  },
  "PatchChild:#childScope/1": {
    "PatchEffect:": _.a,
    "PatchMarkedWrite:input_item": _.b
  },
  "PatchChild:BranchScopes:#text/2": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/2": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "y",
      "PatchChild:#childScope/1": {
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-async-shared-value/child.marko/effect/input_name+input_item#0",
        "PatchMarkedWrite:input_item": _.b
      }
    }
  }
}
