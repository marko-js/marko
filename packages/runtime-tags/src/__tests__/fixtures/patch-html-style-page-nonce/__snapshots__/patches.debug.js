// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-html-style-page-nonce/template.marko/shell#2 PatchNonce:=#style/0=#style/1!packages/runtime-tags/src/__tests__/fixtures/patch-html-style-page-nonce/template.marko/effect/input_attrs#1; b ;<style>p.s { color: red }</style><style>p.t { color: green }</style>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-html-style-page-nonce/template.marko/shell#2", {
    "PatchAttrs:#style/1": [{
      "data-x": "1"
    }, {
      nonce: 1
    }]
  }, 1],
  "PatchAttrs:#style/1": [{
    "data-x": "1"
  }, {
    nonce: 1
  }],
  "PatchTextContent:#style/1": "p.u { --page: 1 }"
}
;BgE

// PATCH holding BgE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-html-style-page-nonce/template.marko/shell#2", {
    "PatchAttrs:#style/1": [{
      "data-x": "2"
    }, {
      nonce: 1
    }]
  }, 1],
  "PatchAttrs:#style/1": [{
    "data-x": "2"
  }, {
    nonce: 1
  }],
  "PatchTextContent:#style/1": "p.u { --page: 2 }"
}
