// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-script-style-nonce/tags/holder.marko/shell#0 #childScope/0>PatchNonce:=#script/0=#style/1=#style/2!#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-created-child-script-style-nonce/tags/styled.marko/effect/input_attrs#0;/ b b b&;<script>window.fromChild = 1</script><style>.x { color: red }</style><style>.y { color: blue }</style>`
{
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-child-script-style-nonce/tags/holder.marko/shell#0", {
      "PatchChild:#childScope/0": {
        "PatchAttrs:#style/2": [{
          "data-x": "x1"
        }, {
          nonce: 1
        }]
      }
    }]
  }
}
;CAE

// PATCH holding CAE
{
  "PatchChild:#childScope/0": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-child-script-style-nonce/tags/holder.marko/shell#0", {
      "PatchChild:#childScope/0": {
        "PatchAttrs:#style/2": [{
          "data-x": "x2"
        }, {
          nonce: 1
        }]
      }
    }]
  }
}
