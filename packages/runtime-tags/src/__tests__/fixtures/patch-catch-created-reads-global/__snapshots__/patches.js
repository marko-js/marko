// PATCH
[`a3 Pb=a10`, `a10;D ;<i> </i>`, `a7 Pb=a9`, `a9;D ;<i> </i>`]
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
  ka: {
    ta: "g2 early",
    pb: 1,
    s: {
      Sa0: 0,
      Sa1: 0,
      we: "early"
    },
    cAb: {
      ta: "y"
    }
  },
  kb: {
    ta: "g2 late",
    pb: 1,
    s: {
      Sa4: 0,
      Sa5: 0,
      we: "late"
    },
    cAb: {
      ta: "y"
    }
  }
}
(_.a.f("y"), 0)
;D3I

// PATCH holding D3I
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
  ka: {
    ta: "g3 early",
    pb: 1,
    s: {
      Sa0: 0,
      Sa1: 0,
      we: "early"
    },
    cAb: {
      ta: "z"
    }
  },
  kb: {
    ta: "g3 late",
    pb: 1,
    s: {
      Sa4: 0,
      Sa5: 0,
      we: "late"
    },
    cAb: {
      ta: "z"
    }
  }
}
(_.a.f("z"), 0)
