// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/shell#5 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/holder.marko/effect#0;/ b&;<button>read</button>`
{
  "$global:": {
    theme: "light"
  },
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/shell#5", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/fn/$theme#0")
      }
    }
  }],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1,
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "light",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/shown.marko/effect/theme#0",
        "PatchBind:theme": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/fn/$theme#0"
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
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/shell#5", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/fn/$theme#0")
      }
    }
  }],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}

// PATCH holding DAQ
{
  "$global:": {
    theme: "dark"
  },
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/shell#5", {
    "PatchChild:#childScope/0": {
      "PatchMarkedWrite:input_options": {
        theme: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/fn/$theme#0")
      }
    }
  }],
  "PatchChild:BranchScopes:#text/1": {
    "PatchPending:#text/0": 1
  }
}
{
  "PatchChild:BranchScopes:#text/1": {
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "dark",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/tags/shown.marko/effect/theme#0",
        "PatchBind:theme": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-global-bound-function-call/template.marko/fn/$theme#0"
      }
    }
  }
}
