// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-same-input-loop-constant/template.marko/shell#0;D%c%;<li><!>:<!></li>`
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-same-input-loop-constant/template.marko/shell#0", "a", {
    "PatchText:#text/0": "a",
    "PatchSetup:": {
      "PatchText:#text/1": 3
    }
  }, "b", {
    "PatchText:#text/0": "b",
    "PatchSetup:": {
      "PatchText:#text/1": 4
    }
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-same-input-loop-constant/template.marko/shell#0", "a", {
    "PatchText:#text/0": "a",
    "PatchSetup:": {
      "PatchText:#text/1": 5
    }
  }, "b", {
    "PatchText:#text/0": "b",
    "PatchSetup:": {
      "PatchText:#text/1": 6
    }
  }, "c", {
    "PatchText:#text/0": "c",
    "PatchSetup:": {
      "PatchText:#text/1": 7
    }
  }]
}
