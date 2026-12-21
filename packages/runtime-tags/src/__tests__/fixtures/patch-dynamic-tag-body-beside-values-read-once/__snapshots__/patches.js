// PATCH
`a1`
{
  fa: [">main", "a1"],
  cAa: {
    cAa: {
      ca: {
        ta: "b"
      }
    }
  },
  xi: (function*(a) {
    yield* a
  })(["once b"]),
  xj: {
    *[(_.a = ["same b"], Symbol.iterator)]() {
      yield* _.a
    }
  },
  xk: {
    name: "b"
  },
  xl: new Map([
    ["0", "b wrapped"]
  ])
}
;CAE

// PATCH holding CAE
{
  fa: [">main", "a1"],
  cAa: {
    cAa: {
      ca: {
        ta: "c"
      }
    }
  },
  xi: (function*(a) {
    yield* a
  })(["once c"]),
  xj: {
    *[(_.a = ["same c"], Symbol.iterator)]() {
      yield* _.a
    }
  },
  xk: {
    name: "c"
  },
  xl: new Map([
    ["0", "c wrapped"]
  ])
}
