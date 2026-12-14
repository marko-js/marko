// PATCH holding Dgs
[`a3 Pb=a11`, `a11;D ;<i> </i>`, `a8 Pb=a10`, `a10;D ;<i> </i>`]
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
  ka: [{
    ta: "g1 early",
    pb: 1,
    s: {
      i: "a0 a1",
      we: "early"
    },
    cAb: {
      ta: "x"
    }
  }, "a3"],
  kb: [{
    ta: "g1 late",
    pb: 1,
    s: {
      i: "a5 a6",
      we: "late"
    },
    cAb: {
      ta: "x"
    }
  }, "a8"]
}
(_.a.f("x"), 0)
;Dy4o
