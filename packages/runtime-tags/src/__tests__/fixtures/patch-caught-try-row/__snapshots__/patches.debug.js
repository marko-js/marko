// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_2*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_1*shell PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_3*content=packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_2*content;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_3*content;D%b%;<p><!><!></p>`]
{
  "PatchLoop:#main/0": [1, {
    "PatchCatch:#text/0": {
      "PatchText:#text/0": 1
    }
  }, 2, {
    "PatchChild:BranchScopes:#text/0": [{
      "PatchText:#text/0": 2,
      "PatchText:#text/1": ""
    }, 1]
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_1*shell"]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#main/0": [1, {
    "PatchCatch:#text/0": {
      "PatchText:#text/0": 1
    }
  }, 3, {
    "PatchCatch:#text/0": {
      "PatchText:#text/0": 3
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_1*shell"]
}

// PATCH holding CQ4
{
  "PatchLoop:#main/0": [1, {
    "PatchChild:BranchScopes:#text/0": [{
      "PatchText:#text/0": 1,
      "PatchText:#text/1": ""
    }, 1]
  }, 3, {
    "PatchCatch:#text/0": {
      "PatchText:#text/0": 3
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko_1*shell"]
}
