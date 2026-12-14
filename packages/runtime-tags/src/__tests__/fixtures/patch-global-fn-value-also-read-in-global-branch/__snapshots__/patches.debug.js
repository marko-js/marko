// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-value-also-read-in-global-branch/template.marko_1*shell;D ;<span> </span>`
{
  "$global:": {
    brand: "q",
    unit: "km",
    show: !0
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "qkm"
  },
  "PatchText:#text/1": "q:km",
  "PatchBranch:#text/2": [{
    "PatchText:#text/0": "km"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-value-also-read-in-global-branch/template.marko_1*shell"]
}
;BgI

// PATCH holding BgI
{
  "$global:": {
    brand: "q",
    unit: "mi",
    show: !0
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "qmi"
  },
  "PatchText:#text/1": "q:mi",
  "PatchBranch:#text/2": [{
    "PatchText:#text/0": "mi"
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-value-also-read-in-global-branch/template.marko_1*shell"]
}

// PATCH holding BgI
{
  "$global:": {
    brand: "r",
    unit: "mi",
    show: !1
  },
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "rmi"
  },
  "PatchText:#text/1": "r:mi",
  "PatchBranch:#text/2": 0
}
