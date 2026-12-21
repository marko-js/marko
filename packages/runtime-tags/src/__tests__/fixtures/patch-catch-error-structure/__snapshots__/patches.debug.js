// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/content#2 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/effect#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#6;Db%;<b>missing <!></b>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#9;D ;<span> </span>`]
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/content#2", {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#6", {
      "PatchText:#text/0": "SHOWN_a"
    }],
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#9", {
      "PatchText:#text/0": "SHOWN_x"
    }, {
      "PatchText:#text/0": "SHOWN_y"
    }]
  }]
}
;DSoB

// PATCH holding DSoB
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#8,<i>failed</i>`
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/content#2", {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#8", 0, 1],
    "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#9", {
      "PatchText:#text/0": "SHOWN_z"
    }]
  }]
}
;DToB

// PATCH holding DToB
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#5;D ;<p> </p>`
{
  "PatchChild:BranchScopes:#text/0": [{
      "PatchText:#text/0": "ok"
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/shell#5", "packages/runtime-tags/src/__tests__/fixtures/patch-catch-error-structure/template.marko/content#2"]
  ]
}
;DT4
