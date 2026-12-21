// PATCH
`a2 a4;D%c%c%;<li><!>:<!>:<!></li>`
{
  $: {
    x: "2"
  },
  lc: ["a2", {
    ta: "a",
    tb: "2"
  }, {
    ta: "b",
    tb: "2"
  }, {
    ta: "c",
    tb: "2"
  }]
}
;BAE

// PATCH holding BAE
{
  $: {
    x: "3"
  },
  lc: ["a2", {
    ta: "c",
    tb: "3"
  }]
}
