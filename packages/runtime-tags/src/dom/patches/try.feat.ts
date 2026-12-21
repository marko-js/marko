import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
} from "../../common/types";
import { setBranch } from "../control-flow";
import "./child.feat";
import { createAndSetupBranch } from "../renderer";
import { _resumed } from "../resume";
import { installSetupEntry } from "./setup-entry";
import { getContent } from "./shells";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.TryBody]: string[];
  }
}

// A created scope's setup builds each of its `<try>`s (`key=bodyId=catchId=placeholderId`),
// as `_try` does in setup.
installSetupEntry(
  PatchKey.TryBody,
  (scope, accessor, [bodyId, catchId, placeholderId]) => {
    setBranch(scope, accessor, getContent(bodyId)!, createAndSetupBranch);
    const branch = scope[AccessorPrefix.BranchScopes + accessor] as BranchScope;
    branch[AccessorProp.BranchAccessor] = accessor;
    // A try with no `@catch` leaves its id empty when it has a `@placeholder`.
    branch[AccessorProp.CatchContent] =
      catchId === "1" ? 1 : catchId && _resumed[catchId];
    branch[AccessorProp.PlaceholderContent] = _resumed[placeholderId];
  },
);
