// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/labeled.marko; D l ;<label> </label><input>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/plain.marko;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#4;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#0; D l ;<label> </label><input>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#6;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#2; D l ;<label> </label><input>`, `packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#7;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#4", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/labeled.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-0-text0_0-uid",
        "PatchAttr:#input/2 id": _.a
      },
      "PatchText:#text/1": "b"
    }
  }, {
    "PatchDynamicTag:#text/0": _.e = "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/plain.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "c"
    }
  }],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#6", {
    "PatchDynamicTag:#text/0": [">p", _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#p/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.b = "sM_-0-text0_1-bodyId",
          "PatchAttr:#input/2 id": _.b
        },
        "PatchText:#text/1": "b"
      }
    }
  }, {
    "PatchDynamicTag:#text/0": [">div", _.c],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#div/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.d = "sM_-1-text0_1-bodyId",
          "PatchAttr:#input/2 id": _.d
        },
        "PatchText:#text/1": "c"
      }
    }
  }],
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": [_.e, _.f = "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#2"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "b"
    }
  }, {
    "PatchDynamicTag:#text/0": [0, _.f],
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.g = "sM_-1-text0_2-nullId",
        "PatchAttr:#input/2 id": _.g
      },
      "PatchText:#text/1": "c"
    }
  }]
}
;Efs

// PATCH holding Efs
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#4", {
    "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/labeled.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetup:": {
        "PatchAttr:#label/0 for": _.a = "sM_-0-text0_0-uid",
        "PatchAttr:#input/2 id": _.a
      },
      "PatchText:#text/1": "c"
    }
  }],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#6", {
    "PatchDynamicTag:#text/0": [">p", "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#p/0": {
        "PatchSetup:": {
          "PatchAttr:#label/0 for": _.b = "sM_-0-text0_1-bodyId",
          "PatchAttr:#input/2 id": _.b
        },
        "PatchText:#text/1": "c"
      }
    }
  }],
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/tags/plain.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-id-dynamic-known/template.marko/content#2"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "c"
    }
  }]
}
