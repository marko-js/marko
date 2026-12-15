import { AccessorPrefix, type Scope } from "../../common/types";
import { resumeCtx } from "./apply";
import { installContentOwner } from "./child.feat";

// A branch stores its renderer under the same node accessor. A regular
// child keeps its own scope here, which has no indexOf.
installContentOwner((scope, accessor) => {
  const key =
    scope[
      accessor.replace(
        AccessorPrefix.BranchScopes,
        AccessorPrefix.ConditionalRenderer,
      )
    ];
  const space = key?.indexOf?.(" ");
  if (space > 0) return resumeCtx(+key.slice(space + 1)) as Scope;
});
