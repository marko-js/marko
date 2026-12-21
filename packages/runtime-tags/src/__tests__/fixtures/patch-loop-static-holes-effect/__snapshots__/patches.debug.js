// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#5;D%c%;<p><!>:<!></p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#4; ;<div></div>`]
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/2": "b",
    "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/effect/input_note#0"
  }, {
    "PatchText:#text/2": "b",
    "PatchEffect:": _.a
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#4", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#5", {
      "PatchSetup:": {
        "PatchText:#text/0": 1
      },
      "PatchText:#text/1": "b"
    }, {
      "PatchSetup:": {
        "PatchText:#text/0": 2
      },
      "PatchText:#text/1": "b"
    }]
  }],
  "PatchMarkedWrite:input_note": "b"
}
;Cww

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/2": "c",
    "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/effect/input_note#0"
  }, {
    "PatchText:#text/2": "c",
    "PatchEffect:": _.a
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#4", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#5", {
      "PatchSetup:": {
        "PatchText:#text/0": 1
      },
      "PatchText:#text/1": "c"
    }, {
      "PatchSetup:": {
        "PatchText:#text/0": 2
      },
      "PatchText:#text/1": "c"
    }]
  }],
  "PatchMarkedWrite:input_note": "c"
}

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/2": "d",
    "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/effect/input_note#0"
  }, {
    "PatchText:#text/2": "d",
    "PatchEffect:": _.a
  }],
  "PatchBranch:#text/2": 0,
  "PatchMarkedWrite:input_note": "d"
}

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/2": "e",
    "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/effect/input_note#0"
  }, {
    "PatchText:#text/2": "e",
    "PatchEffect:": _.a
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#4", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes-effect/template.marko/shell#5", {
      "PatchSetup:": {
        "PatchText:#text/0": 1
      },
      "PatchText:#text/1": "e"
    }, {
      "PatchSetup:": {
        "PatchText:#text/0": 2
      },
      "PatchText:#text/1": "e"
    }]
  }],
  "PatchMarkedWrite:input_note": "e"
}
