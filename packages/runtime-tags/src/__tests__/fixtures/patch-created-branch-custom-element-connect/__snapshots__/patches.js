// PATCH
`a1 !a0; ;<x-probe></x-probe>`
{
  ba: ["a1", {
    "adata-label": "b",
    o: {
      Fa2: 1
    }
  }]
}
;BAE

// PATCH holding BAE
{
  ba: ["a1", {
    "adata-label": "c",
    o: {
      Fa2: 1
    }
  }]
}

// PATCH holding BAE
{
  ba: 0
}

// PATCH holding BAE
{
  ba: ["a1", {
    "adata-label": "d",
    o: {
      Fa2: 1
    }
  }]
}
