// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#7,<em>on sale</em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#6;D%b%;<li><!><!></li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#1;D%b%;<section><!><!></section>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#6", 3, {
    "PatchText:#text/0": "Milk",
    "PatchBranch:#text/1": "packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#7"
  }, 1, {
    "PatchText:#text/0": "Apples",
    "PatchBranch:#text/1": 0
  }, 2, {
    "PatchText:#text/0": "Bread",
    "PatchBranch:#text/1": 0
  }],
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#1", {
    "PatchText:#text/0": "2 deals",
    "PatchBranch:#text/1": 0
  }],
  "PatchChild:#childScope/2": {
    "PatchText:#text/0": "hot"
  }
}
;DTQ

// PATCH holding DTQ
`packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#4;D ;<small> </small>`
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#6", 3, {
    "PatchText:#text/0": "Milk",
    "PatchBranch:#text/1": 0
  }, 2, {
    "PatchText:#text/0": "Bread",
    "PatchBranch:#text/1": "packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#7"
  }],
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#1", {
    "PatchText:#text/0": "1 deal",
    "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#4", {
      "PatchText:#text/0": "ends soon"
    }]
  }],
  "PatchChild:#childScope/2": {
    "PatchText:#text/0": "hot"
  }
}
;DTw

// PATCH holding DTw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#6", 2, {
    "PatchText:#text/0": "Bread",
    "PatchBranch:#text/1": "packages/runtime-tags/src/__tests__/fixtures/patch-nested-flow/template.marko/shell#7"
  }],
  "PatchBranch:#text/1": 0,
  "PatchChild:#childScope/2": {
    "PatchText:#text/0": "sold"
  }
}
