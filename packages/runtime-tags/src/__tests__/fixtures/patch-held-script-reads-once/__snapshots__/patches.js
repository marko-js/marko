// PATCH
`a7,`
{
  cAa: {
    ba: ["a7", {
      e: "a2"
    }],
    pb: 1
  },
  xe: "b"
}

// PATCH
`a7,`
{
  cAa: {
    ba: ["a7", {
      e: "a2"
    }],
    pb: 1
  },
  xe: "c"
}
{
  cAa: {
    cAb: {
      ta: "c"
    }
  }
}
;CAI

// PATCH holding CAI
{
  cAa: {
    ba: ["a7", {
      e: "a2"
    }],
    pb: 1,
    cAb: {
      ta: "c"
    }
  },
  xe: "c"
}

// PATCH holding CAI
{
  cAa: {
    ba: ["a7", {
      e: "a2"
    }],
    pb: 1,
    cAb: {
      ta: "d"
    }
  },
  xe: "d"
}
