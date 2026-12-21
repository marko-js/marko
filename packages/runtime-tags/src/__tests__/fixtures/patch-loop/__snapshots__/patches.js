// PATCH
`a2;D ;<li> </li>`
{
  ta: "Store",
  lb: ["a2", 1, {
    ta: "Apples!"
  }, 2, {
    ta: "Bread"
  }]
}
;BAE

// PATCH holding BAE
{
  ta: "Store",
  lb: ["a2", 1, {
    ta: "Apples!"
  }, 2, {
    ta: "Bread"
  }, 3, {
    ta: "Milk"
  }]
}

// PATCH holding BAE
{
  ta: "Store",
  lb: ["a2", 3, {
    ta: "Milk"
  }, 1, {
    ta: "Apples!"
  }]
}

// PATCH holding BAE
{
  ta: "Store",
  lb: []
}

// PATCH holding BAE
{
  ta: "Store",
  lb: ["a2", 2, {
    ta: "Rye"
  }, 3, {
    ta: "Milk"
  }]
}
