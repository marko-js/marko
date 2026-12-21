// PATCH
{
  "$global:": {
    brand: "q"
  },
  "PatchChild:#childScope/1": {
    "PatchLoop:#text/0": [, {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "q0"
      }
    }, {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "q1"
      }
    }]
  }
}

// PATCH
{
  "$global:": {
    brand: "r"
  },
  "PatchChild:#childScope/1": {
    "PatchLoop:#text/0": [, {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "r0"
      }
    }, {
      "PatchChild:#childScope/0": {
        "PatchText:#text/0": "r1"
      }
    }]
  }
}
