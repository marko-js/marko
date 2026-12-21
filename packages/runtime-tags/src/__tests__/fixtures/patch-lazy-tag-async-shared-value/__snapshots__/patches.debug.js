// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-lazy-tag-async-shared-value/child.marko", {
  "PatchChild:#childScope/1": {
    "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-tag-async-shared-value/child.marko/effect/input_name+input_item#0",
    "PatchMarkedWrite:input_item": {
      label: "b"
    }
  },
  "PatchChild:BranchScopes:#text/2": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/2": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "y",
      "PatchChild:#childScope/2": {
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-lazy-tag-async-shared-value/child.marko/effect/input_name+input_item#0",
        "PatchMarkedWrite:input_item": _(0)["PatchChild:#childScope/1"]["PatchMarkedWrite:input_item"]
      }
    }
  }
}
