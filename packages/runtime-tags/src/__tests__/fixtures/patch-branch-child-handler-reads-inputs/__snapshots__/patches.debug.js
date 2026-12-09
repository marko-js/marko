// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko_1*shell;/ b&;<button>pick</button>`
{
  "PatchBranch:#text/1": [{
    "PatchChild:#childScope/0": {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/tags/pick.marko_0_input_onPick#3",
      "PatchSetup:": {
        "PatchBind:input_onPick": "^packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko_1/onPick"
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko_1*shell"],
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
  "PatchBranch:#text/1": [{
    "PatchChild:#childScope/0": {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/tags/pick.marko_0_input_onPick#3",
      "PatchSetup:": {
        "PatchBind:input_onPick": "^packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko_1/onPick"
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-branch-child-handler-reads-inputs/template.marko_1*shell"],
  "PatchMarkedWrite:input_a": "w",
  "PatchMarkedWrite:input_b": 4
}
