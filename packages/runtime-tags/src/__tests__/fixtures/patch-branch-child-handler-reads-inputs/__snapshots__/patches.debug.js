// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko/shell#1;/ b&;<button>pick</button>`
{
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko/shell#1", {
    "PatchChild:#childScope/0": {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/tags/pick.marko/effect/input_onPick#0",
      "PatchSetup:": {
        "PatchBind:input_onPick": "^packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko/fn/$onPick#0"
      }
    }
  }],
  "PatchMarkedWrite:input_a": "y",
  "PatchMarkedWrite:input_b": 2
}
;BgI

// PATCH holding BgI
{
  "PatchBranch:#text/1": 0,
  "PatchMarkedWrite:input_a": "z",
  "PatchMarkedWrite:input_b": 3
}

// PATCH holding BgI
{
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko/shell#1", {
    "PatchChild:#childScope/0": {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/tags/pick.marko/effect/input_onPick#0",
      "PatchSetup:": {
        "PatchBind:input_onPick": "^packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko/fn/$onPick#0"
      }
    }
  }],
  "PatchMarkedWrite:input_a": "w",
  "PatchMarkedWrite:input_b": 4
}
