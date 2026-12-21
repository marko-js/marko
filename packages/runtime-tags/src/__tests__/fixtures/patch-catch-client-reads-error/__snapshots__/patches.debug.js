// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#2 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/effect#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#4 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/effect/err_cause_code#5`]
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#2", {
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message1",
    "PatchText:#text/0": _.a
  }],
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#4", {
    "PatchMarkedWrite:err_cause_code": "SHOWN_code1"
  }]
}
;CwYD

// PATCH holding CwYD
{
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#2", {
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message2",
    "PatchText:#text/0": _.a
  }],
  "PatchCatch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#4", {
    "PatchMarkedWrite:err_cause_code": "SHOWN_code2"
  }]
}

// PATCH holding CwYD
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/shell#6;D ;<p> </p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/shell#7;D ;<p> </p>`]
{
  "PatchChild:BranchScopes:#text/0": [{
      "PatchText:#text/0": "ok"
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/shell#6", "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#2"]
  ],
  "PatchChild:BranchScopes:#text/1": [{
      "PatchText:#text/0": "ok"
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/shell#7", "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko/content#4"]
  ]
}
;Cx4
