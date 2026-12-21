// PATCH holding Dgs
[`a2 Pb=a8`, `a8;D ;<i> </i>`, `a3 Pb=a11`, `a11;D ;<i> </i>`]
{
  $: {
    label: "g1",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  ka: ["a2", {
    ta: "g1 early",
    pb: 1,
    s: {
      I: "a6 a7",
      we: "early"
    },
    cAb: {
      ta: "x"
    }
  }],
  kb: ["a3", {
    ta: "g1 late",
    pb: 1,
    s: {
      I: "a9 a10",
      we: "late"
    },
    cAb: {
      ta: "x"
    }
  }]
}
(_.a.f("x"), 0)
;D04Y
