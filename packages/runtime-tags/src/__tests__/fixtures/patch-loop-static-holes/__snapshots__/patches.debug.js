// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#4;D%c%;<p><!>:<!></p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#3; ;<div></div>`]
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/1": "b"
  }, {
    "PatchText:#text/1": "b"
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#3", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#4", {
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
  }]
}
;Cww

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/1": "c"
  }, {
    "PatchText:#text/1": "c"
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#3", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#4", {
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
  }]
}

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/1": "d"
  }, {
    "PatchText:#text/1": "d"
  }],
  "PatchBranch:#text/2": 0
}

// PATCH holding Cww
{
  "PatchLoop:#ul/0": [, {
    "PatchText:#text/1": "e"
  }, {
    "PatchText:#text/1": "e"
  }],
  "PatchBranch:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#3", {
    "PatchLoop:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-static-holes/template.marko/shell#4", {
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
  }]
}
