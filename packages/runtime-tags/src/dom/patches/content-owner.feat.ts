import { AccessorPrefix, type Scope } from "../../common/types";
import { documentScope } from "./apply";
import { installContentOwner } from "./child.feat";

// A content branch with no lexical reads can still hold a function bound
// through the scope that defined it. The renderer key names that scope.
installContentOwner((scope, accessor) => {
  if (accessor.startsWith(AccessorPrefix.BranchScopes)) {
    const key =
      scope[
        AccessorPrefix.ConditionalRenderer +
          accessor.slice(AccessorPrefix.BranchScopes.length)
      ];
    const owner = typeof key === "string" && / (\d+)$/.exec(key);
    if (owner) return documentScope(+owner[1]) as Scope;
  }
});
