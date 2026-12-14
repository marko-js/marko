// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-custom-element-attrs/template.marko_1*shell; ;<x-row></x-row>`
{
  "PatchLoop:#text/0": ["a", {
    "PatchAttr:#x-row/0 label": "A",
    "PatchAttr:#x-row/0 data-id": "a"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-custom-element-attrs/template.marko_1*shell"]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#text/0": ["b", {
    "PatchAttr:#x-row/0 label": "B",
    "PatchAttr:#x-row/0 data-id": "b"
  }, "a", {
    "PatchAttr:#x-row/0 label": "A",
    "PatchAttr:#x-row/0 data-id": "a"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-custom-element-attrs/template.marko_1*shell"]
}

// PATCH holding BAE
{
  "PatchLoop:#text/0": ["a", {
    "PatchAttr:#x-row/0 label": "A",
    "PatchAttr:#x-row/0 data-id": "a"
  }, "c", {
    "PatchAttr:#x-row/0 label": "C",
    "PatchAttr:#x-row/0 data-id": "c"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-custom-element-attrs/template.marko_1*shell"]
}
