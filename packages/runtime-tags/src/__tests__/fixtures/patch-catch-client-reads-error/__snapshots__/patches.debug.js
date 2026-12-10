// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_3`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-client-reads-error/template.marko_4_err_cause_code#3`]
{
  "PatchCatch:#text/0": {
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message1",
    "PatchText:#text/0": _.a
  },
  "PatchCatch:#text/1": {
    "PatchMarkedWrite:err_cause_code": "SHOWN_code1"
  }
}
;Cxg

// PATCH holding Cxg
{
  "PatchCatch:#text/0": {
    "PatchMarkedWrite:err_message": _.a = "SHOWN_message2",
    "PatchText:#text/0": _.a
  },
  "PatchCatch:#text/1": {
    "PatchMarkedWrite:err_cause_code": "SHOWN_code2"
  }
}

// PATCH holding Cxg
{
  "PatchChild:BranchScopes:#text/0": [{
    "PatchText:#text/0": "ok"
  }, 1],
  "PatchChild:BranchScopes:#text/1": [{
    "PatchText:#text/0": "ok"
  }, 1]
}
