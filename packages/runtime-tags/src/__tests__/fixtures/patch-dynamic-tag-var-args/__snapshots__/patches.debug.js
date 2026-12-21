// PATCH
`^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko/effect#1; D ;<button> </button>`
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/template.marko/var/n#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchSetup:": {
      "PatchBind:#TagVariableChange": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko/fn/$valueChange#0"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko/fill/n#2": 5
    }
  }
}
;BAA

// PATCH holding BAA
{
  "PatchDynamicTag:#text/0": [0, 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/template.marko/var/n#0"]
}

// PATCH holding BAA
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/template.marko/var/n#0"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchSetup:": {
      "PatchBind:#TagVariableChange": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko/fn/$valueChange#0"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-var-args/counter.marko/fill/n#2": 7
    }
  }
}
