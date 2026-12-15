// PATCH holding Dgs
[`a3 Pb=a12`, `a12;D ;<i> </i>`, `a8 Pb=a11`, `a11;D ;<i> </i>`]
{
  $: {
    label: "g2",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  ka: [{
    ta: "g2 early",
    pb: 1,
    s: {
      i: "a0 a1",
      we: "early"
    },
    cAb: {
      ta: "y"
    }
  }, "a3"],
  kb: [{
    ta: "g2 late",
    pb: 1,
    s: {
      i: "a5 a6",
      we: "late"
    },
    cAb: {
      ta: "y"
    }
  }, "a8"]
}
(_.a.f("y"), 0)
;Dy4o

// PATCH holding Dy4o
{
  $: {
    label: "g3",
    p: (p => p = new Promise((f, r) => _.a = {
      f,
      r(e) {
        p.catch(_ => 0);
        r(e)
      }
    }))()
  },
  ka: [{
    ta: "g3 early",
    pb: 1,
    s: {
      i: "a0 a1",
      we: "early"
    },
    cAb: {
      ta: "z"
    }
  }, "a3"],
  kb: [{
    ta: "g3 late",
    pb: 1,
    s: {
      i: "a5 a6",
      we: "late"
    },
    cAb: {
      ta: "z"
    }
  }, "a8"]
}
(_.a.f("z"), 0)
