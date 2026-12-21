// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop/template.marko/shell#2;D ;<li> </li>`
{
  "PatchText:#text/0": "Store",
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop/template.marko/shell#2", 1, {
    "PatchText:#text/0": "Apples!"
  }, 2, {
    "PatchText:#text/0": "Bread"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop/template.marko/shell#2", 1, {
    "PatchText:#text/0": "Apples!"
  }, 2, {
    "PatchText:#text/0": "Bread"
  }, 3, {
    "PatchText:#text/0": "Milk"
  }]
}

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop/template.marko/shell#2", 3, {
    "PatchText:#text/0": "Milk"
  }, 1, {
    "PatchText:#text/0": "Apples!"
  }]
}

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchLoop:#ul/1": []
}

// PATCH holding BAE
{
  "PatchText:#text/0": "Store",
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop/template.marko/shell#2", 2, {
    "PatchText:#text/0": "Rye"
  }, 3, {
    "PatchText:#text/0": "Milk"
  }]
}
