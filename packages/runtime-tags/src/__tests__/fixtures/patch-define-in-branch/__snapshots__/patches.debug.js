// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-define-in-branch/template.marko/shell#3 >#childScope/0> >#childScope/1>;/D%c%l&/D%c%l&;<li><!>: <!></li><li><!>: <!></li>`
{
  "PatchBranch:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-in-branch/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchText:#text/0": "a"
      },
      "PatchText:#text/1": "1"
    },
    "PatchChild:#childScope/1": {
      "PatchSetup:": {
        "PatchText:#text/0": "b"
      },
      "PatchText:#text/1": "1"
    }
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchBranch:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-in-branch/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchText:#text/0": "a"
      },
      "PatchText:#text/1": "2"
    },
    "PatchChild:#childScope/1": {
      "PatchSetup:": {
        "PatchText:#text/0": "b"
      },
      "PatchText:#text/1": "2"
    }
  }]
}

// PATCH holding BAE
{
  "PatchBranch:#ul/0": 0
}
