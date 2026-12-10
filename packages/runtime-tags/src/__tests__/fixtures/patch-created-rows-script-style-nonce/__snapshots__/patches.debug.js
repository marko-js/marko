// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-script-style-nonce/tags/holder.marko_1*shell PatchNonce:=#script/0=#style/1=#style/2!packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-script-style-nonce/tags/holder.marko_1_input_attrs#0:4; b b bD ;<script>window.fromFor = 1</script><style>.x { color: red }</style><style>.y { color: blue }</style><p> </p>`
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["a", {
      "PatchAttrs:#style/2": [{
        "data-x": "x1"
      }, {
        nonce: 1
      }],
      "PatchText:#text/3": "a"
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-script-style-nonce/tags/holder.marko_1*shell"]
  }
}
;BgE

// PATCH holding BgE
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["a", {
      "PatchAttrs:#style/2": [{
        "data-x": "x2"
      }, {
        nonce: 1
      }],
      "PatchText:#text/3": "a"
    }, "b", {
      "PatchAttrs:#style/2": [{
        "data-x": "x2"
      }, {
        nonce: 1
      }],
      "PatchText:#text/3": "b"
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-script-style-nonce/tags/holder.marko_1*shell"]
  }
}
