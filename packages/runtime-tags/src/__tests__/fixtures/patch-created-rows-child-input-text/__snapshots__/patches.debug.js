// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-input-text/template.marko/shell#0;/D l&;<p> </p>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-input-text/template.marko/shell#0", "a", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "A"
    }
  }]
}
;BgI

// PATCH holding BgI
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-input-text/template.marko/shell#0", "b", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "B"
    }
  }, "a", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "A"
    }
  }]
}

// PATCH holding BgI
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-input-text/template.marko/shell#0", "a", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "A"
    }
  }, "c", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "C"
    }
  }]
}
