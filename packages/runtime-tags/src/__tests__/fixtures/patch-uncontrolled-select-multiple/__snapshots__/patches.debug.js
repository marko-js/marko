// PATCH
{
  "PatchLoop:#form/0": [, {
    "PatchControl:3#select/0": _.a = ["b"]
  }, {
    "PatchControl:3#select/0": _.a
  }]
}

// PATCH
{
  "PatchLoop:#form/0": [, {
    "PatchControl:3#select/0": _.a = ["a", "b"]
  }, {
    "PatchControl:3#select/0": _.a
  }]
}
