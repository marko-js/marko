// PATCH
`a0; ;<script>\n      { const main = document.querySelector("main");\n      main.dataset.ran = (+main.dataset.ran || 0) + 1;\n      main.dataset.nonce = document.currentScript.getAttribute("nonce");\n      main.dataset.connected = document.currentScript.isConnected; }\n    </script>`
{
  ba: ["a0", {
    anonce: "n1"
  }],
  tb: "a, and the branch it revealed"
}
;BAE

// PATCH holding BAE
{
  ba: ["a0", {
    anonce: "n1"
  }],
  tb: "b"
}

// PATCH holding BAE
{
  ba: 0,
  tb: "b"
}

// PATCH holding BAE
{
  ba: ["a0", {
    anonce: "n2"
  }],
  tb: "b"
}
