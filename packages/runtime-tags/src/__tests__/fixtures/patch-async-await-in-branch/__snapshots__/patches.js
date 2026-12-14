// PATCH
[`a1 Pa=a2;b%;<!><!><!>`, `a2;D ;<em> </em>`]
{
  ta: "Store",
  bb: [{
    pa: 1,
    cAa: {
      ta: "hi"
    }
  }, "a1"]
}
;CQY

// PATCH holding CQY
{
  ta: "Store!",
  bb: [{
    pa: 1
  }, "a1"]
}
{
  cAb: {
    cAa: {
      ta: "slow"
    }
  }
}

// PATCH holding CQY
`a3,<em>closed</em>`
{
  ta: "Store!",
  bb: [1, 0, "a3"]
}
;CQ4

// PATCH holding CQ4
{
  ta: "Open",
  bb: [{
    pa: 1
  }, "a1"]
}
{
  cAb: {
    cAa: {
      ta: "back"
    }
  }
}
