// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-html-script-branch/template.marko/shell#0; ;<script>\n      { const main = document.querySelector("main");\n      main.dataset.ran = (+main.dataset.ran || 0) + 1;\n      main.dataset.nonce = document.currentScript.getAttribute("nonce");\n      main.dataset.connected = document.currentScript.isConnected; }\n    </script>`
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-html-script-branch/template.marko/shell#0", {
    "PatchAttr:#script/0 nonce": "n1"
  }],
  "PatchText:#text/1": "a, and the branch it revealed"
}
;BAE

// PATCH holding BAE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-html-script-branch/template.marko/shell#0", {
    "PatchAttr:#script/0 nonce": "n1"
  }],
  "PatchText:#text/1": "b"
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": 0,
  "PatchText:#text/1": "b"
}

// PATCH holding BAE
{
  "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-html-script-branch/template.marko/shell#0", {
    "PatchAttr:#script/0 nonce": "n2"
  }],
  "PatchText:#text/1": "b"
}
