// PATCH
`a1 N=a=b=c!a0; b b ;<script>window.fromBranch = 1</script><style>.x { color: red }</style><style>.y { color: blue }</style>`
{
  ba: ["a1", {
    jc: [{
      "data-x": "x1"
    }, {
      nonce: 1
    }]
  }]
}
;BAE

// PATCH holding BAE
{
  ba: ["a1", {
    jc: [{
      "data-x": "x2"
    }, {
      nonce: 1
    }]
  }]
}

// PATCH holding BAE
{
  ba: 0
}

// PATCH holding BAE
{
  ba: ["a1", {
    jc: [{
      "data-x": "x4"
    }, {
      nonce: 1
    }]
  }]
}
