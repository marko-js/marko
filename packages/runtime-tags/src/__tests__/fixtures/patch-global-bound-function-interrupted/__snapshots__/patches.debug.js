// PATCH
{
  "$global:": {
    user: {
      theme: "dark",
      name: "a"
    }
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}

// PATCH
{
  "$global:": {
    locale: "en"
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/setup/input_text+highlight#2": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/fn/$highlight#0"
      }
    }
  }
}

// PATCH
{
  "$global:": {
    user: {
      theme: "dark",
      name: "b"
    }
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/setup/input_text+highlight#2": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/fn/$highlight#0"
      }
    }
  }
}

// PATCH
{
  "$global:": {
    user: {
      theme: "light",
      name: "b"
    }
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/setup/input_text+highlight#2": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-interrupted/lazy.marko/fn/$highlight#0"
      }
    }
  }
}
