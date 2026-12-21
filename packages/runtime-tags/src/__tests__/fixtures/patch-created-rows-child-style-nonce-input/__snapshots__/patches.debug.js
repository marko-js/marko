// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-style-nonce-input/template.marko/shell#0;/ b&;<style>.late { color: red }</style>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-style-nonce-input/template.marko/shell#0", "a", {
    "PatchChild:#childScope/0": {
      "PatchAttr:#style/0 nonce": "doc"
    }
  }]
}
;BgI

// PATCH holding BgI
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-rows-child-style-nonce-input/template.marko/shell#0", "b", {
    "PatchChild:#childScope/0": {
      "PatchAttr:#style/0 nonce": "doc"
    }
  }, "a", {
    "PatchChild:#childScope/0": {
      "PatchAttr:#style/0 nonce": "doc"
    }
  }]
}
