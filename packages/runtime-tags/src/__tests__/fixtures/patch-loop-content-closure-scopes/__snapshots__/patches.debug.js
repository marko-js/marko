// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-closure-scopes/template.marko/content#0;D ;<p> </p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-closure-scopes/template.marko/shell#2;/E lD%m&;<div class=panel><h4> </h4><div class=body><!></div></div>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-closure-scopes/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "L0b",
      "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-content-closure-scopes/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "T0b"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "L1b",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "T1b"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "L2b",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "T2b"
      }
    }
  }]
}
;CQw
