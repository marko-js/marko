// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/content#3`
{
  "PatchChild:#childScope/0": {
    "PatchChild:BranchScopes:#text/1": {
      "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/content#3", {
        "PatchText:#text/0": "boom two"
      }]
    }
  },
  "PatchMarkedWrite:input_fail": !0,
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/subscribers/input_fail#5": "input_fail",
  "PatchMarkedWrite:input_x": "two",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/subscribers/input_x#6": "input_x"
}
;CgM

// PATCH holding CgM
{
  "PatchChild:#childScope/0": {
    "PatchChild:BranchScopes:#text/1": {
      "PatchChild:BranchScopes:#text/0": [{
          "PatchText:#text/0": "three"
        },
        ["packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/shell#4", "packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/content#3"]
      ]
    }
  },
  "PatchMarkedWrite:input_fail": !1,
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/subscribers/input_fail#5": "input_fail",
  "PatchMarkedWrite:input_x": "three",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-stateful-consumer-try/template.marko/subscribers/input_x#6": "input_x"
}
