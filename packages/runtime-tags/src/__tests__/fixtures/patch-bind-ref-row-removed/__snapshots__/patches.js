// PATCH
`a2 !a>b0;/ Db%l&;<button class=hold>hold <!></button>`
{
  la: ["a", {
    xd: "A2",
    ca: {
      tb: "A2",
      xd: {
        actions: {
          read: _([
            ["a", 0]
          ], "a0")
        },
        label: "A2",
        hold: _([
          ["a", 0]
        ], "a1")
      }
    }
  }, "b", {
    xd: "B2",
    ca: {
      tb: "B2",
      xd: {
        actions: {
          read: _([
            ["a", 1]
          ], "a0")
        },
        label: "B2",
        hold: _([
          ["a", 1]
        ], "a1")
      }
    }
  }, "a2"]
}
;BgE

// PATCH holding BgE
{
  la: ["a", {
    xd: "A3",
    ca: {
      tb: "A3",
      xd: {
        actions: {
          read: _([
            ["a", 0]
          ], "a0")
        },
        label: "A3",
        hold: _([
          ["a", 0]
        ], "a1")
      }
    }
  }, "a2"]
}
