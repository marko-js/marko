// PATCH
`a3;b%;<!><!><!>`
{
  lc: [{
    fa: [">span", 0, {
      label: "x",
      content: {
        content: _([], "a2", 1)
      }
    }],
    cAa: {
      cAa: {
        ta: "b"
      }
    }
  }, "a3"],
  xf: "b",
  Sa8: "f"
}
;CgQ

// PATCH holding CgQ
{
  lc: [{
    fa: [">span", 0, {
      label: "x",
      content: {
        content: _([], "a2", 1)
      }
    }],
    cAa: {
      cAa: {
        ta: "c"
      }
    }
  }, "a3"],
  xf: "c",
  Sa8: "f"
}

// PATCH holding CgQ
{
  lc: [{
    fa: [">span", 0, {
      label: "y",
      content: _.a = {
        content: _([], "a2", 1)
      }
    }],
    cAa: {
      cAa: {
        ta: "c"
      }
    }
  }, {
    fa: [">span", 0, {
      label: "x",
      content: _.a
    }],
    cAa: {
      cAa: {
        ta: "c"
      }
    }
  }, "a3"],
  xf: "c",
  Sa8: "f"
}
