// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-style-items/template.marko_1*shell; D ;<p style=font-weight:bold;text-align:left> </p>`
{
  "PatchAttrStyleItem:#div/0 color": "blue",
  "PatchAttrStyleItem:#div/0 opacity": 0,
  "PatchLoop:#text/1": [{
    "PatchAttrStyleItem:#p/0 width": $,
    "PatchText:#text/1": "a"
  }, {
    "PatchAttrStyleItem:#p/0 width": "50%",
    "PatchText:#text/1": "b"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-style-items/template.marko_1*shell"]
}
;BAE

// PATCH holding BAE
{
  "PatchAttrStyleItem:#div/0 color": $,
  "PatchAttrStyleItem:#div/0 opacity": !1,
  "PatchLoop:#text/1": [{
    "PatchAttrStyleItem:#p/0 width": "20px",
    "PatchText:#text/1": "a"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-style-items/template.marko_1*shell"]
}
