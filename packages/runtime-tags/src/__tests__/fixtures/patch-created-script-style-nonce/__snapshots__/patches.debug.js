// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko_1*shell PatchNonce:=#script/0=#style/1=#style/2!packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko_1_input_attrs#0:4; b b ;<script>window.fromBranch = 1</script><style>.x { color: red }</style><style>.y { color: blue }</style>`
{
  "PatchBranch:#text/0": [{
    "PatchAttrs:#style/2": [{
      "data-x": "x1"
    }, {
      nonce: 1
    }]
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko_1*shell"]
}
;BAE

// PATCH holding BAE
{
  "PatchBranch:#text/0": [{
    "PatchAttrs:#style/2": [{
      "data-x": "x2"
    }, {
      nonce: 1
    }]
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko_1*shell"]
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": 0
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": [{
    "PatchAttrs:#style/2": [{
      "data-x": "x4"
    }, {
      nonce: 1
    }]
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-script-style-nonce/template.marko_1*shell"]
}
