// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#4;D ;<li> </li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#2;D ;<aside> </aside>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#4", 3, {
    "PatchText:#text/0": "Milk"
  }, 1, {
    "PatchText:#text/0": "Apples!"
  }, 2, {
    "PatchText:#text/0": "Bread!"
  }],
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#2", {
    "PatchText:#text/0": "Big Sale"
  }],
  "PatchText:#text/2": "hello"
}
;BwY

// PATCH holding BwY
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#4", 2, {
    "PatchText:#text/0": "Bread!"
  }],
  "PatchBranch:#text/1": 0,
  "PatchText:#text/2": "bye"
}

// PATCH holding BwY
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#4", 2, {
    "PatchText:#text/0": "Bread!"
  }, 4, {
    "PatchText:#text/0": "Eggs"
  }],
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-shift/template.marko/shell#2", {
    "PatchText:#text/0": "Back"
  }],
  "PatchText:#text/2": "again"
}
