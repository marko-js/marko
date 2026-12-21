// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-style-module-read-split/template.marko/shell#0; D ;<li style="background-image:url(&#34;/tile.svg?size=2&amp;tone=light&#34;);padding:4px;margin:4px"> </li>`
{
  "PatchAttrStyleItem:#div/0 color": $,
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-style-module-read-split/template.marko/shell#0", 1, {
    "PatchAttrStyleItem:#li/0 width": "20px",
    "PatchText:#text/1": "a"
  }, 2, {
    "PatchAttrStyleItem:#li/0 width": "5px",
    "PatchText:#text/1": "b"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchAttrStyleItem:#div/0 color": "blue",
  "PatchLoop:#ul/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-style-module-read-split/template.marko/shell#0", 2, {
    "PatchAttrStyleItem:#li/0 width": $,
    "PatchText:#text/1": "b"
  }]
}
