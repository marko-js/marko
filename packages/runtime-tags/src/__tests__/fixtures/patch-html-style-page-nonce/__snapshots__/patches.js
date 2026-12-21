// PATCH
`a2 N=a=b!a1; b ;<style>p.s { color: red }</style><style>p.t { color: green }</style>`
{
  ba: ["a2", {
    jb: [{
      "data-x": "1"
    }, {
      nonce: 1
    }]
  }, 1],
  jb: [{
    "data-x": "1"
  }, {
    nonce: 1
  }],
  mb: "p.u { --page: 1 }"
}
;BgE

// PATCH holding BgE
{
  ba: ["a2", {
    jb: [{
      "data-x": "2"
    }, {
      nonce: 1
    }]
  }, 1],
  jb: [{
    "data-x": "2"
  }, {
    nonce: 1
  }],
  mb: "p.u { --page: 2 }"
}
