// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/shell#1,<p>shown</p>`
{
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/shell#1", {
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/setup/input_count#2"
      }
    }]
  },
  "PatchChild:#childScope/3": {
    "PatchBranch:#text/0": [_.a, {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/effect/input_count#0"
    }],
    "PatchMarkedWrite:input_count": 10
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/shell#1", {
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/setup/input_count#2"
      }
    }]
  },
  "PatchChild:#childScope/3": {
    "PatchBranch:#text/0": [_.a, {
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-caller-effect/tags/child.marko/effect/input_count#0"
    }],
    "PatchMarkedWrite:input_count": 11
  }
}
