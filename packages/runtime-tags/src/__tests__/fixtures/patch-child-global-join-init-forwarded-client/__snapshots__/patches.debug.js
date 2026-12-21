// PATCH
{
  "$global:": {
    x: "y"
  },
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-global-join-init-forwarded-client/tags/child.marko/setup/input_a#4": "input_a",
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-global-join-init-forwarded-client/tags/child.marko/setup/input_a+input_b#3": "input_a",
      "PatchMarkedWrite:input_a": "y"
    }
  }
}

// PATCH
{
  "$global:": {
    x: "z"
  },
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-global-join-init-forwarded-client/tags/child.marko/setup/input_a#4": "input_a",
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-child-global-join-init-forwarded-client/tags/child.marko/setup/input_a+input_b#3": "input_a",
      "PatchMarkedWrite:input_a": "z"
    }
  }
}
