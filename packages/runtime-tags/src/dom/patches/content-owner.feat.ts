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
    if (typeof key === "string") {
      const sep = key.lastIndexOf(" ");
      const id = +key.slice(sep + 1);
      if (sep >= 0 && id) return documentScope(id) as Scope;
    }
  }
});
