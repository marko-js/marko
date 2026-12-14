// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4_err_cause_code#3`]
{
  "PatchCatch:#text/0": [{
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message1",
    "PatchText:#text/0": _.a
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3*content"],
  "PatchCatch:#text/1": [{
    "PatchMarkedWrite:err_cause_code": "SHOWN_code1"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4*content"]
}
;C9g

// PATCH holding C9g
{
  "PatchCatch:#text/0": [{
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message2",
    "PatchText:#text/0": _.a
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3*content"],
  "PatchCatch:#text/1": [{
    "PatchMarkedWrite:err_cause_code": "SHOWN_code2"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4*content"]
}

// PATCH holding C9g
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_1*content;D ;<p> </p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_2*content;D ;<p> </p>`]
{
  "PatchChild:BranchScopes:#text/0": [{
      "PatchText:#text/0": "ok"
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_1*content", "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3*content"]
  ],
  "PatchChild:BranchScopes:#text/1": [{
      "PatchText:#text/0": "ok"
    },
    ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_2*content", "packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4*content"]
  ]
}
;Cx4
