// PATCH
[`a0 !a1`, `b2;b%;<!><!><!>`]
{
  ca: {
    xg: "b",
    Sb6: "g",
    ba: ["b2", {
      fa: "^^^a0",
      cAa: {
        xe: {
          content: _(["a", "Aa"], "b0", 1, {
            2: "two"
          }),
          *[(_.a = [{
            content: _(["a", "Aa"], "b0", 1, {
              2: "three"
            })
          }], Symbol.iterator)]() {
            yield this;
            yield* _.a
          }
        },
        ia3: "e",
        o: {
          Fa2: !0
        }
      }
    }]
  }
}
;CxI

// PATCH holding CxI
{
  ca: {
    xg: "c",
    Sb6: "g",
    ba: ["b2", {
      fa: "^^^a0",
      cAa: {
        xe: {
          content: _(["a", "Aa"], "b0", 1, {
            2: "four"
          }),
          *[Symbol.iterator]() {
            yield this
          }
        },
        ia3: "e",
        o: {
          Fa2: !0
        }
      }
    }]
  }
}

// PATCH holding CxI
{
  ca: {
    xg: "d",
    Sb6: "g",
    ba: ["b2", {
      fa: "^^^a0",
      cAa: {
        xe: {
          content: _(["a", "Aa"], "b0", 1, {
            2: "five"
          }),
          *[(_.a = [{
            content: _(["a", "Aa"], "b0", 1, {
              2: "six"
            })
          }], Symbol.iterator)]() {
            yield this;
            yield* _.a
          }
        },
        ia3: "e",
        o: {
          Fa2: !0
        }
      }
    }]
  }
}
