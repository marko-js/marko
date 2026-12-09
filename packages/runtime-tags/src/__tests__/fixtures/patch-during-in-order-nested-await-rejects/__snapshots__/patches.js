// PATCH
{
  ia1: "e",
  xe: (p => p = new Promise((f, r) => _.a = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  xf: (p => p = new Promise((f, r) => _.b = {
    f,
    r(e) {
      p.catch(_ => 0);
      r(e)
    }
  }))(),
  Sa3: "f"
}
(_.a.f("c"), _.b.f("d"), 0)
