// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-beside-values-read-once/template.marko/content#1`
{
  "PatchDynamicTag:#text/0": [">main", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-beside-values-read-once/template.marko/content#1"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#main/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "b"
      }
    }
  },
  "PatchMarkedWrite:input_once": (function*(a) {
    yield* a
  })(["once b"]),
  "PatchMarkedWrite:input_same": {
    *[(_.a = ["same b"], Symbol.iterator)]() {
      yield* _.a
    }
  },
  "PatchMarkedWrite:input_own": {
    name: "b"
  },
  "PatchMarkedWrite:map": new Map([
    ["0", "b wrapped"]
  ])
}
;CAM

// PATCH holding CAM
{
  "PatchDynamicTag:#text/0": [">main", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-body-beside-values-read-once/template.marko/content#1"],
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:BranchScopes:#main/0": {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "c"
      }
    }
  },
  "PatchMarkedWrite:input_once": (function*(a) {
    yield* a
  })(["once c"]),
  "PatchMarkedWrite:input_same": {
    *[(_.a = ["same c"], Symbol.iterator)]() {
      yield* _.a
    }
  },
  "PatchMarkedWrite:input_own": {
    name: "c"
  },
  "PatchMarkedWrite:map": new Map([
    ["0", "c wrapped"]
  ])
}
