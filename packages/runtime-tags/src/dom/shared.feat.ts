import { withBranches } from "../common/helpers";
import { SHARED_DETACH_REGISTER_ID } from "../common/meta";
import { AccessorProp, type BranchScope } from "../common/types";
import { _resumed } from "./resume";
import { trackRenderBranch } from "./scope";

// Injected for a `<shared>` tag with markup: resume parents its scope to the
// branch around the caller that rendered it, which it must outlive.
_resumed[SHARED_DETACH_REGISTER_ID] = withBranches((shared: BranchScope) => {
  shared[AccessorProp.ParentBranch]?.[AccessorProp.BranchScopes]!.delete(
    shared,
  );
  shared[AccessorProp.ParentBranch] = shared[AccessorProp.Owner] = undefined;
  trackRenderBranch(shared);
});
