// PATCH
[`a3;D ;<li> </li>`, `a1; ;<ul></ul>`, `a0;D%b%;<li><!><!></li>`]
{
  la: ["a0", "a", {
    ta: "a",
    bb: 0
  }, "b", {
    ta: "b",
    bb: ["a1", {
      la: ["a3", {
        ta: "x"
      }]
    }]
  }]
}
;CQ4

// PATCH holding CQ4
{
  la: ["a0", "b", {
    ta: "b",
    bb: ["a1", {
      la: ["a3", {
        ta: "x"
      }, {
        ta: "y"
      }]
    }]
  }, "c", {
    ta: "c",
    bb: 0
  }]
}
