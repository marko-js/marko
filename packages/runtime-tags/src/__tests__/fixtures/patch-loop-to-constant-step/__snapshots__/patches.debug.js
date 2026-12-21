// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#2 !packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/effect#0; D ;<button> </button>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#3 !packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/effect#1; D ;<button> </button>`]
{
  "PatchLoop:#div/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#2", 1, {
    "PatchText:#text/1": 1
  }, 3, {
    "PatchText:#text/1": 3
  }, 5, {
    "PatchText:#text/1": 5
  }, 7, {
    "PatchText:#text/1": 7
  }, 9, {
    "PatchText:#text/1": 9
  }],
  "PatchLoop:#div/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#3", 0, {
    "PatchText:#text/1": 0
  }, 3, {
    "PatchText:#text/1": 3
  }, 6, {
    "PatchText:#text/1": 6
  }]
}
;BwY

// PATCH holding BwY
{
  "PatchLoop:#div/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#2", 1, {
    "PatchText:#text/1": 1
  }, 3, {
    "PatchText:#text/1": 3
  }],
  "PatchLoop:#div/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-to-constant-step/template.marko/shell#3", {
    "PatchText:#text/1": 0
  }]
}
