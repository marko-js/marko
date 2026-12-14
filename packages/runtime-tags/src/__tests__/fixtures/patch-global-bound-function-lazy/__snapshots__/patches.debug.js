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
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko", {
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/1": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0_input_text#5_highlight#6/setup": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0/highlight"
      }
    }
  }
}

// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko", {
  "$global:": {
    user: {
      theme: "dark",
      name: "b"
    }
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/1": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0_input_text#5_highlight#6/setup": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0/highlight"
      }
    }
  }
}

// PATCH
"ready:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko", {
  "$global:": {
    user: {
      theme: "light",
      name: "b"
    }
  },
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/1": {
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0_input_text#5_highlight#6/setup": "highlight",
        "PatchBind:highlight": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-lazy/lazy.marko_0/highlight"
      }
    }
  }
}
