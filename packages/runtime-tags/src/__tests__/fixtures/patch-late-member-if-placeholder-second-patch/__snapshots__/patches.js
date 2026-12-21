// PATCH
{
  xe: (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  Sa6: "e",
  xf: "b",
  Sa8: "f"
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
  Sa6: "e",
  xf: "c",
  Sa8: "f"
}
(_.a.f(1), 0)
