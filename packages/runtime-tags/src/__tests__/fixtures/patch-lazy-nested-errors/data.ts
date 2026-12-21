export async function reviews(n: number) {
  if (!n) throw new Error("reviews down");
  return `Reviews of ${n}`;
}
export async function item(n: number) {
  if (!n) throw new Error("items down");
  return `Details of ${n}`;
}
