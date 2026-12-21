// PATCH
[`a7,<em>on sale</em>`, `a6;D%b%;<li><!><!></li>`, `a1;D%b%;<section><!><!></section>`]
{
  la: ["a6", 3, {
    ta: "Milk",
    bb: "a7"
  }, 1, {
    ta: "Apples",
    bb: 0
  }, 2, {
    ta: "Bread",
    bb: 0
  }],
  bb: ["a1", {
    ta: "2 deals",
    bb: 0
  }],
  cc: {
    ta: "hot"
  }
}
;DRo

// PATCH holding DRo
`a4;D ;<small> </small>`
{
  la: ["a6", 3, {
    ta: "Milk",
    bb: 0
  }, 2, {
    ta: "Bread",
    bb: "a7"
  }],
  bb: ["a1", {
    ta: "1 deal",
    bb: ["a4", {
      ta: "ends soon"
    }]
  }],
  cc: {
    ta: "hot"
  }
}
;DR4

// PATCH holding DR4
{
  la: ["a6", 2, {
    ta: "Bread",
    bb: "a7"
  }],
  bb: 0,
  cc: {
    ta: "sold"
  }
}
