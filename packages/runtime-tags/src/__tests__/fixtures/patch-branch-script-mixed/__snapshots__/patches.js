// PATCH
`a1,<p>promo</p>`
{
  $: {
    brand: "Marko"
  },
  ta: "Store",
  bb: ["a1", {
    e: "a0"
  }],
  xg: "b"
}
;BAE

// PATCH holding BAE
{
  $: {
    brand: "Marko"
  },
  ta: "Store!",
  bb: ["a1", {
    e: "a0"
  }],
  xg: "b"
}

// PATCH holding BAE
{
  $: {
    brand: "Fresh"
  },
  ta: "Store",
  bb: ["a1", {
    e: "a0"
  }],
  xg: "b"
}

// PATCH holding BAE
{
  $: {
    brand: "Patch"
  },
  ta: "Store",
  bb: ["a1", {
    e: "a0"
  }],
  xg: "c"
}
