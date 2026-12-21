// PATCH holding Dgs
[`a3 Pb=a9`, `a9;D ;<i> </i>`, `a4 Pb=a12`, `a12;D ;<i> </i>`]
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
  ka: ["a3", {
    ta: "g2 early",
    pb: 1,
    s: {
      I: "a7 a8",
      we: "early"
    },
    cAb: {
      ta: "y"
    }
  }],
  kb: ["a4", {
    ta: "g2 late",
    pb: 1,
    s: {
      I: "a10 a11",
      we: "late"
    },
    cAb: {
      ta: "y"
    }
  }]
}
(_.a.f("y"), 0)
;D04Y

// PATCH holding D04Y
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
  ka: ["a3", {
    ta: "g3 early",
    pb: 1,
    s: {
      I: "a7 a8",
      we: "early"
    },
    cAb: {
      ta: "z"
    }
  }],
  kb: ["a4", {
    ta: "g3 late",
    pb: 1,
    s: {
      I: "a10 a11",
      we: "late"
    },
    cAb: {
      ta: "z"
    }
  }]
}
(_.a.f("z"), 0)
