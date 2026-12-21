// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-closure/template.marko/shell#2 packages/runtime-tags/src/__tests__/fixtures/patch-loop-closure/template.marko/setup/boost#3;D bD ;<li> <span> </span></li>`
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-closure/template.marko/shell#2", {
    "PatchText:#text/0": "Apples"
  }, {
    "PatchText:#text/0": "Bread"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-closure/template.marko/shell#2", {
    "PatchText:#text/0": "Apples"
  }, {
    "PatchText:#text/0": "Bread"
  }, {
    "PatchText:#text/0": "Milk"
  }]
}
