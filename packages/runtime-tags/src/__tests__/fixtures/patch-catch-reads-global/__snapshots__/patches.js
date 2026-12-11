// PATCH
[`a3 Pb=a9`, `a9;D ;<i> </i>`, `a7 Pb=a8`, `a8;D ;<i> </i>`]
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
  ka: {
    ta: "g1 early",
    pb: 1,
    s: {
      Sa0: 0,
      Sa1: 0,
      we: "early"
    },
    cAb: {
      ta: "x"
    }
  },
  kb: {
    ta: "g1 late",
    pb: 1,
    s: {
      Sa4: 0,
      Sa5: 0,
      we: "late"
    },
    cAb: {
      ta: "x"
    }
  }
}
(_.a.f("x"), 0)
;D3g
