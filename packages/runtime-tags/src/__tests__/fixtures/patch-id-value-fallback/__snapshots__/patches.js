// PATCH
`a2;/ D l b&;<label> </label><input>`
{
  aid: "sM_A",
  ld: ["a2", "b", {
    ca: {
      afor: "sM_gbTA",
      s: {
        tb: "b"
      },
      ac$id: "sM_gbTA",
      "ac$aria-describedby": "sM_A"
    }
  }, "c", {
    ca: {
      afor: "provided-c",
      s: {
        tb: "c"
      },
      ac$id: "provided-c",
      "ac$aria-describedby": "sM_A"
    }
  }]
}
;BgE

// PATCH holding BgE
{
  aid: "sM_A",
  ld: ["a2", "b", {
    ca: {
      afor: "provided-b",
      s: {
        tb: "b"
      },
      ac$id: "provided-b",
      "ac$aria-describedby": "sM_A"
    }
  }, "c", {
    ca: {
      afor: "sM_gcTA",
      s: {
        tb: "c"
      },
      ac$id: "sM_gcTA",
      "ac$aria-describedby": "sM_A"
    }
  }]
}

// PATCH holding BgE
{
  aid: _.a = "provided-heading",
  ld: ["a2", "c", {
    ca: {
      afor: "sM_gcTA",
      s: {
        tb: "c"
      },
      ac$id: "sM_gcTA",
      "ac$aria-describedby": _.a
    }
  }, "d", {
    ca: {
      afor: "sM_gdTA",
      s: {
        tb: "d"
      },
      ac$id: "sM_gdTA",
      "ac$aria-describedby": _.a
    }
  }]
}
