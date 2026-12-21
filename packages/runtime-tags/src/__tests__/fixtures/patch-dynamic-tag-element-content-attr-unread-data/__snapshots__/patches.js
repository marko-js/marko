// PATCH
[`a0`, `a6;D ;<p> </p>`, `a2`, `a7;D ;<b> </b>`]
{
  fa: [">div", "^a0", {}],
  cAa: {
    cAa: {
      la: ["a6", 1, {
        ta: "b 1"
      }, 2, {
        ta: "b 2"
      }]
    }
  },
  cb: {
    fa: [">section", "^^a2", {
      class: "b"
    }],
    cAa: {
      cAa: {
        la: ["a7", 1, {
          ta: "b 1"
        }, 2, {
          ta: "b 2"
        }]
      }
    }
  }
}
;DR4

// PATCH holding DR4
{
  fa: [">div", 0, {}],
  cb: {
    fa: [">section", "^^a2", {
      class: "c"
    }],
    cAa: {
      cAa: {
        la: ["a7", 1, {
          ta: "c 1"
        }]
      }
    }
  }
}

// PATCH holding DR4
{
  fa: [">main", "^a0", {}],
  cAa: {
    cAa: {
      la: ["a6", 1, {
        ta: "d 1"
      }, 2, {
        ta: "d 2"
      }]
    }
  },
  cb: {
    fa: [">main", "^^a2", {
      class: "d"
    }],
    cAa: {
      cAa: {
        la: ["a7", 1, {
          ta: "d 1"
        }, 2, {
          ta: "d 2"
        }]
      }
    }
  }
}
