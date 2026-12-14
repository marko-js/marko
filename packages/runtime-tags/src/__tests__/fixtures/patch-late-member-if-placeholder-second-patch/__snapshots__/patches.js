// PATCH
{
  xe: (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  Sa4: "e",
  xf: "b",
  Sa5: "f"
}
(_.a.f(1), 0)

// PATCH
{
  xe: (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  Sa4: "e",
  xf: "c",
  Sa5: "f"
}
(_.a.f(1), 0)
