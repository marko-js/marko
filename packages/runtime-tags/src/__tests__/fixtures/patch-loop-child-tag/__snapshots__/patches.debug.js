// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-tag/template.marko/shell#2;/D%b%l&;<li><!><!></li>`
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-tag/template.marko/shell#2", 1, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "one",
      "PatchText:#text/1": ""
    }
  }, 2, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "two",
      "PatchText:#text/1": " 🔥"
    }
  }]
}
;BgI

// PATCH holding BgI
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-child-tag/template.marko/shell#2", 2, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "two!",
      "PatchText:#text/1": ""
    }
  }]
}
