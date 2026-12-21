// PATCH
[`a2 Pa=a5;b%;<!><!><!>`, `a5;D ;<em> </em>`]
{
  ta: "Store",
  bb: ["a2", {
    pa: 1,
    cAa: {
      ta: "hi"
    }
  }]
}
;CQo

// PATCH holding CQo
{
  ta: "Store!",
  bb: ["a2", {
    pa: 1
  }]
}
{
  cAb: {
    cAa: {
      ta: "slow"
    }
  }
}

// PATCH holding CQo
`a4,<em>closed</em>`
{
  ta: "Store!",
  bb: ["a4", 0, 1]
}
;CQ4

// PATCH holding CQ4
{
  ta: "Open",
  bb: ["a2", {
    pa: 1
  }]
}
{
  cAb: {
    cAa: {
      ta: "back"
    }
  }
}
