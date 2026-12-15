import { AccessorPrefix, type Scope } from "../../common/types";
import { documentScope } from "./apply";
import { installContentOwner } from "./child.feat";

// Only a branch accessor changes here. A child scope stays an object,
// and only an owner-bound renderer has a space in its key.
installContentOwner((scope, accessor) => {
  const key =
    scope[
      accessor.replace(
        AccessorPrefix.BranchScopes,
        AccessorPrefix.ConditionalRenderer,
      )
    ];
  if (typeof key === "string") {
    const owner = key.split(" ")[1];
    if (owner) return documentScope(+owner) as Scope;
  }
});
