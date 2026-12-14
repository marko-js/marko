// PATCH
{
  "$global:": {
    user: "ann"
  },
  "PatchChild:#childScope/1": {
    "PatchText:#text/1": "ann"
  }
}

// PATCH
{
  "$global:": {
    user: "cat"
  },
  "PatchChild:#childScope/1": {
    "PatchText:#text/1": "hidden"
  }
}
