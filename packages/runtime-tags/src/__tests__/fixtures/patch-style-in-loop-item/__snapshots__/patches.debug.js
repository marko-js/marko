// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-style-in-loop-item/template.marko/shell#0 PatchStyleShell:=#style/0; ;<style></style><b class=k>item</b>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-style-in-loop-item/template.marko/shell#0", "a", {
    "PatchStyle:#style/0 --M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19in-19loop-19item-1btemplate-1amarko_0": "red"
  }, "b", {
    "PatchStyle:#style/0 --M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19in-19loop-19item-1btemplate-1amarko_0": "blue"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-style-in-loop-item/template.marko/shell#0", "b", {
    "PatchStyle:#style/0 --M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19in-19loop-19item-1btemplate-1amarko_0": "green"
  }]
}
