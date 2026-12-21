// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/shell#5 >#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/subscribe/n#2;0&D%c%;<span><!>:<!></span>`
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/shell#5", {
    "PatchSetup:": {
      "PatchVar:#childScope/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/var/value#3"
    },
    "PatchText:#text/2": "a"
  }, {
    "PatchSetup:": {
      "PatchVar:#childScope/0": _.a
    },
    "PatchText:#text/2": "b"
  }]
}
;BAE

// PATCH holding BAE
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/shell#5", {
    "PatchSetup:": {
      "PatchVar:#childScope/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-define-return-state-created-var-loop-row/template.marko/var/value#3"
    },
    "PatchText:#text/2": "a"
  }, {
    "PatchSetup:": {
      "PatchVar:#childScope/0": _.a
    },
    "PatchText:#text/2": "b"
  }, {
    "PatchSetup:": {
      "PatchVar:#childScope/0": _.a
    },
    "PatchText:#text/2": "c"
  }]
}
