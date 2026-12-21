// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko/shell#1 PatchNonce:=#script/0=#style/1=#style/2!packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko/effect/input_attrs#0; b b ;<script>window.fromBranch = 1</script><style>.x { color: red }</style><style>.y { color: blue }</style>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko/shell#1", {
    "PatchAttrs:#style/2": [{
      "data-x": "x1"
    }, {
      nonce: 1
    }]
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko/shell#1", {
    "PatchAttrs:#style/2": [{
      "data-x": "x2"
    }, {
      nonce: 1
    }]
  }]
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": 0
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko/shell#1", {
    "PatchAttrs:#style/2": [{
      "data-x": "x4"
    }, {
      nonce: 1
    }]
  }]
}
