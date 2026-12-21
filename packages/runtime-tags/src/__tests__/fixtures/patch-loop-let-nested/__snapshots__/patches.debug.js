// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#2 !packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/effect#0;D l ;<span> </span><button>note</button>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#1;D%b%;<li><!><!></li>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#1", 1, {
    "PatchText:#text/0": "Fuji Apples",
    "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#2", {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/fill/notes#3": 0
      }
    }]
  }]
}
;BwY

// PATCH holding BwY
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#1", 1, {
    "PatchText:#text/0": "Fuji Apples",
    "PatchBranch:#text/1": 0
  }]
}

// PATCH holding BwY
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#1", 1, {
    "PatchText:#text/0": "Fuji Apples",
    "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#2", {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/fill/notes#3": 0
      }
    }]
  }]
}

// PATCH holding BwY
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#1", 2, {
    "PatchText:#text/0": "Milk",
    "PatchBranch:#text/1": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/shell#2", {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/fill/notes#3": 0
      }
    }]
  }, 1, {
    "PatchText:#text/0": "Fuji Apples",
    "PatchBranch:#text/1": [_.a, {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-loop-let-nested/template.marko/fill/notes#3": 0
      }
    }]
  }]
}
