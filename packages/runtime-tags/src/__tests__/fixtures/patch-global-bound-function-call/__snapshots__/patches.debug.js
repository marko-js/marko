// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_2*shell !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/holder.marko_0;/ b&;<button>read</button>`
{
  "$global:": {
    theme: "light"
  },
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_0/theme")
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_2*shell"],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "light",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/shown.marko_0_theme#4",
        "PatchBind:theme": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_0/theme"
      }
    }
  }
}
;DAQ

// PATCH holding DAQ
{
  "$global:": {
    theme: "dark"
  },
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_0/theme")
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_2*shell"],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}

// PATCH holding DAQ
{
  "$global:": {
    theme: "dark"
  },
  "PatchBranch:#text/0": [{
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_0/theme")
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_2*shell"],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "dark",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/shown.marko_0_theme#4",
        "PatchBind:theme": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko_0/theme"
      }
    }
  }
}
