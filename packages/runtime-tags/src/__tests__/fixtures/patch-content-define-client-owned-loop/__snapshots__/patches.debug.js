// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/shell#4;D%b%;<li><!><!></li>`
{
  "PatchChild:#childScope/1": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/shell#4", {
      "PatchText:#text/0": "x",
      "PatchText:#text/1": "2"
    }, {
      "PatchText:#text/0": "y",
      "PatchText:#text/1": "2"
    }]
  },
  "PatchMarkedWrite:input_suffix": "2",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/subscribers/input_suffix#5": "input_suffix"
}
;BAE

// PATCH holding BAE
{
  "PatchChild:#childScope/1": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/shell#4", {
      "PatchText:#text/0": "y",
      "PatchText:#text/1": "3"
    }]
  },
  "PatchMarkedWrite:input_suffix": "3",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/subscribers/input_suffix#5": "input_suffix"
}

// PATCH holding BAE
{
  "PatchChild:#childScope/1": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/shell#4", {
      "PatchText:#text/0": "y",
      "PatchText:#text/1": "4"
    }]
  },
  "PatchMarkedWrite:input_suffix": "4",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-content-define-client-owned-loop/template.marko/subscribers/input_suffix#5": "input_suffix"
}
