import { AccessorProp, type BranchScope } from "../common/types";
import { removeAndDestroyBranch } from "./scope";

// Branches outside the mount belong to the render, even after their first
// caller disappears. Only creation or adoption of such a branch enables this.
export let destroyRender: ((global: object) => void) | undefined;
let renderBranches: WeakMap<object, BranchScope[]>;

export function trackRenderBranch(branch: BranchScope) {
  const global = branch[AccessorProp.Global];
  if (!renderBranches) {
    renderBranches = new WeakMap();
    destroyRender = removeRenderBranches;
  }
  const branches = renderBranches.get(global);
  if (branches) branches.push(branch);
  else renderBranches.set(global, [branch]);
}

function removeRenderBranches(global: object) {
  renderBranches.get(global)?.forEach(removeAndDestroyBranch);
}
