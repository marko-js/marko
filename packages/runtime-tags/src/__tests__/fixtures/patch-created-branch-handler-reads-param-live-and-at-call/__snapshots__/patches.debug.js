// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/shell#1;D l ;<span> </span><button class=log>log</button>`
{
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/shell#1", {
      "PatchText:#text/0": "y2",
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/effect/input_a#0"
    }],
    "PatchMarkedWrite:input_a": "y"
  },
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": [_.a, {
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/setup/input_a#2"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/setup/input_a+input_b#4": "^input_b"
    }],
    "PatchMarkedWrite:input_b": 2
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/1": {
    "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/shell#1", {
      "PatchText:#text/0": "z3",
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/effect/input_a#0"
    }],
    "PatchMarkedWrite:input_a": "z"
  },
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": [_.a, {
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/setup/input_a#2"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-handler-reads-param-live-and-at-call/tags/child.marko/setup/input_a+input_b#4": "^input_b"
    }],
    "PatchMarkedWrite:input_b": 3
  }
}
