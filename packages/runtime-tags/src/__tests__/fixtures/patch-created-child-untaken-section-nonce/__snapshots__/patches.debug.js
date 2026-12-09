// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-untaken-section-nonce/template.marko_1*shell #childScope/0>PatchNonce:=#script/0=#style/1;/ b bD l%c&b;<script>window.fromChild = (window.fromChild || 0) + 1</script><style>.c { color: red }</style><p class="c x"> </p><!><!><!>`
{
  "PatchText:#text/0": "l1",
  "PatchBranch:#text/1": [{
    "PatchChild:#childScope/0": {
      "PatchText:#text/2": "l1",
      "PatchBranch:#text/3": 0
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-untaken-section-nonce/template.marko_1*shell"]
}
;CAM

// PATCH holding CAM
{
  "PatchText:#text/0": "l2",
  "PatchBranch:#text/1": [{
    "PatchChild:#childScope/0": {
      "PatchText:#text/2": "l2",
      "PatchBranch:#text/3": 0
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-untaken-section-nonce/template.marko_1*shell"]
}

// PATCH holding CAM
{
  "PatchText:#text/0": "l3",
  "PatchBranch:#text/1": 0
}

// PATCH holding CAM
{
  "PatchText:#text/0": "l4",
  "PatchBranch:#text/1": [{
    "PatchChild:#childScope/0": {
      "PatchText:#text/2": "l4",
      "PatchBranch:#text/3": 0
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-untaken-section-nonce/template.marko_1*shell"]
}
