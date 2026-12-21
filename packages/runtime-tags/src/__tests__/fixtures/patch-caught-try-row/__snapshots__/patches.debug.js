// PATCH holding CAc
[`packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#3;D%b%;<p><!><!></p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#2 PatchTryBody:#text/0=packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#3=packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/content#0;b%;<!><!><!>`]
{
  "PatchLoop:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#2", 1, {
    "PatchCatch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/content#0", {
      "PatchText:#text/0": 1
    }]
  }, 2, {
    "PatchChild:BranchScopes:#text/0": [{
        "PatchText:#text/0": 2,
        "PatchText:#text/1": ""
      },
      ["packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#3", _.a]
    ]
  }]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#2", 1, {
    "PatchCatch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/content#0", {
      "PatchText:#text/0": 1
    }]
  }, 3, {
    "PatchCatch:#text/0": [_.a, {
      "PatchText:#text/0": 3
    }]
  }]
}

// PATCH holding CQ4
{
  "PatchLoop:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#2", 1, {
    "PatchChild:BranchScopes:#text/0": [{
        "PatchText:#text/0": 1,
        "PatchText:#text/1": ""
      },
      ["packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/shell#3", _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-caught-try-row/template.marko/content#0"]
    ]
  }, 3, {
    "PatchCatch:#text/0": [_.a, {
      "PatchText:#text/0": 3
    }]
  }]
}
