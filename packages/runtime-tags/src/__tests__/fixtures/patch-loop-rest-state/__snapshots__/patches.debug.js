// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-rest-state/template.marko/shell#2 packages/runtime-tags/src/__tests__/fixtures/patch-loop-rest-state/template.marko/setup/count#3;D ;<p> </p>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-rest-state/template.marko/shell#2", "a", {
    "PatchMarkedWrite:rest": {
      x: 1,
      y: 2
    },
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-rest-state/template.marko/setup/count+rest#4": "rest"
  }, "b", {
    "PatchMarkedWrite:rest": {
      z: 3
    },
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-loop-rest-state/template.marko/setup/count+rest#4": "rest"
  }]
}
;BAE
