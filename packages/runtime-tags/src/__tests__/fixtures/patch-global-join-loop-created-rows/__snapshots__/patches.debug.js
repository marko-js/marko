// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-join-loop-created-rows/template.marko/shell#2 packages/runtime-tags/src/__tests__/fixtures/patch-global-join-loop-created-rows/template.marko/setup/n#4;D%c%c%;<li><!>:<!>:<!></li>`
{
  "$global:": {
    x: "2"
  },
  "PatchLoop:#ul/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-join-loop-created-rows/template.marko/shell#2", {
    "PatchText:#text/0": "a",
    "PatchText:#text/1": "2"
  }, {
    "PatchText:#text/0": "b",
    "PatchText:#text/1": "2"
  }, {
    "PatchText:#text/0": "c",
    "PatchText:#text/1": "2"
  }]
}
;BAE

// PATCH holding BAE
{
  "$global:": {
    x: "3"
  },
  "PatchLoop:#ul/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-join-loop-created-rows/template.marko/shell#2", {
    "PatchText:#text/0": "c",
    "PatchText:#text/1": "3"
  }]
}
