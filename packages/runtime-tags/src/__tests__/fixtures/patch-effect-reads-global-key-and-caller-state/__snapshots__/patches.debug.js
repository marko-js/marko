// PATCH
{
  "$global:": {
    user: {
      name: "x"
    }
  },
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-effect-reads-global-key-and-caller-state/tags/child.marko/setup/input_page+input_n#2": "input_n",
    "PatchMarkedWrite:input_n": 2
  }
}

// PATCH
{
  "$global:": {
    user: {
      name: "y"
    }
  },
  "PatchChild:#childScope/0": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-effect-reads-global-key-and-caller-state/tags/child.marko/setup/input_page+input_n#2": "input_n",
    "PatchMarkedWrite:input_n": 2
  }
}
