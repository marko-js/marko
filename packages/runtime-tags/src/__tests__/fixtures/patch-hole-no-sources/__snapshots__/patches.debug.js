// PATCH
{
  "PatchText:#text/2": "b",
  "PatchBranch:#text/4": 0
}

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hole-no-sources/template.marko/shell#2;D ;<b> </b>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hole-no-sources/template.marko/shell#0;D%c%l%;<span><!> <!></span><!><!>`]
{
  "PatchText:#text/2": "c",
  "PatchBranch:#text/4": ["packages/runtime-tags/src/__tests__/fixtures/patch-hole-no-sources/template.marko/shell#0", {
    "PatchSetup:": {
      "PatchText:#text/0": 4,
      "PatchText:#text/1": "x+y"
    },
    "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-hole-no-sources/template.marko/shell#2", {
      "PatchSetup:": {
        "PatchText:#text/0": "x"
      }
    }, {
      "PatchSetup:": {
        "PatchText:#text/0": "y"
      }
    }]
  }]
}
;CQo
