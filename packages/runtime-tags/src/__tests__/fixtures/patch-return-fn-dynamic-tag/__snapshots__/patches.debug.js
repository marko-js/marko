// PATCH
`^packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/first.marko,`
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/first.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/template.marko_0_fn#8/var"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:input_title": "b"
  },
  "PatchBindFill:packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/template.marko_0_fn#8/var": ["packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/first.marko_0/_return", ["BranchScopes:#text/0"]]
}
;BgA

// PATCH holding BgA
`^packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/second.marko,`
{
  "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/second.marko", 0, 0, "packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/template.marko_0_fn#8/var"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:input_title": "c"
  },
  "PatchBindFill:packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/template.marko_0_fn#8/var": ["packages/runtime-tags/src/__tests__/fixtures/patch-return-fn-dynamic-tag/tags/second.marko_0/_return", ["BranchScopes:#text/0"]]
}
;BwM
