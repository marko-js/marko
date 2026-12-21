// PATCH
`a0; ;<x-row></x-row>`
{
  la: ["a0", "a", {
    alabel: "A",
    "adata-id": "a"
  }]
}
;BAE

// PATCH holding BAE
{
  la: ["a0", "b", {
    alabel: "B",
    "adata-id": "b"
  }, "a", {
    alabel: "A",
    "adata-id": "a"
  }]
}

// PATCH holding BAE
{
  la: ["a0", "a", {
    alabel: "A",
    "adata-id": "a"
  }, "c", {
    alabel: "C",
    "adata-id": "c"
  }]
}
