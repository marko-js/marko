// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-html-style-global-nonce/template.marko/shell#0; bD ;<style>.a { color: red }</style><p class=a> </p>`
{
  "$global:": {
    n: "abc"
  },
  "PatchBranch:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-created-branch-html-style-global-nonce/template.marko/shell#0", {
    "PatchAttr:#style/0 nonce": "abc",
    "PatchText:#text/1": "b"
  }]
}
;BAE
