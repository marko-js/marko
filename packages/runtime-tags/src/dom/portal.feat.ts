import { withBranches } from "../common/helpers";
import { PORTAL_BRANCH_REGISTER_ID } from "../common/meta";
import type { BranchScope, Scope } from "../common/types";
import { trackCleanup } from "./abort-signal";
import { portalBranchCleanup } from "./portal";
import { _resumed } from "./resume";

// Injected for a `<portal>` with body content that may unmount on the client:
// attaches synchronous teleported-range removal to the resumed portal branch.
_resumed[PORTAL_BRANCH_REGISTER_ID] = withBranches((branch: BranchScope) => {
  trackCleanup(branch, portalBranchCleanup as unknown as Set<Scope>);
});
