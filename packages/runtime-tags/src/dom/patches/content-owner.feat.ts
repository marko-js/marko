import { AccessorPrefix, type Scope } from "../../common/types";
import { resumeCtx } from "./apply";
import { installContentOwner } from "./child.feat";

// The branch scope and its renderer key share a node accessor.
installContentOwner((scope, accessor) => {
  const key =
    scope[
      accessor.replace(
        AccessorPrefix.BranchScopes,
        AccessorPrefix.ConditionalRenderer,
      )
    ];
  // A regular child maps to its scope. Debug slots can be named indexOf.
  if (MARKO_DEBUG && typeof key !== "string") return;
  const space = key?.indexOf?.(" ");
  if (space > 0) return resumeCtx(+key.slice(space + 1)) as Scope;
});
