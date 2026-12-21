// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-spread/template.marko/shell#3 !packages/runtime-tags/src/__tests__/fixtures/patch-loop-spread/template.marko/effect/item_attrs#1; D ;<li> </li>`
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-spread/template.marko/shell#3", 1, {
    "PatchAttrs:#li/0": {
      class: "b"
    },
    "PatchText:#text/1": 1
  }, 2, {
    "PatchAttrs:#li/0": {
      title: "two"
    },
    "PatchText:#text/1": 2
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-spread/template.marko/shell#3", 2, {
    "PatchAttrs:#li/0": {},
    "PatchText:#text/1": 2
  }]
}
