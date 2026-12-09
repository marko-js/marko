// The translator's half of `IdHop.Site`: an `<id>`'s address numbers each call site rendering
// another scope's content across its template, as a branch adds nothing and accessors could repeat.
import { createOutputRecord } from "../state";

const getIdSites = createOutputRecord(() => ({
  next: 0,
  branches: new Map<object, [first: number, next: number]>(),
}));
export function nextIdSite() {
  return getIdSites().next++;
}

// An `<if>`'s branches never render together, so each numbers its sites from
// the first branch's, and what follows numbers past all of them.
export function enterBranchIdSites(branches: object) {
  const sites = getIdSites();
  const range = sites.branches.get(branches);
  if (range) sites.next = range[0];
  else sites.branches.set(branches, [sites.next, 0]);
}
export function exitBranchIdSites(branches: object) {
  const sites = getIdSites();
  const range = sites.branches.get(branches)!;
  sites.next = range[1] = Math.max(range[1], sites.next);
}
