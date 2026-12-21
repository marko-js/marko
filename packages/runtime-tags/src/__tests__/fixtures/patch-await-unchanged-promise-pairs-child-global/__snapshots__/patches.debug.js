// PATCH
{
  "$global:": {
    suffix: "b"
  },
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": [, {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "2b"
      }
    }, {
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "3b"
      }
    }]
  }
}
