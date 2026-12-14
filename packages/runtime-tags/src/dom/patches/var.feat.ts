import { AccessorProp, PatchKey, type Scope } from "../../common/types";
import { getRegisteredWithScope } from "../resume";
import { setupPatchers } from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Var]: string;
  }
}

// Wires the child at the accessor as main's `_var`: to its call site's scope (a `<define>`
// body's owner is the scope declaring it), replaying a value the child returned first.
setupPatchers[PatchKey.Var] = (scope, accessor, id) => {
  const child = scope[accessor] as Scope;
  child[AccessorProp.TagVariable] = getRegisteredWithScope(scope, id);
  if (AccessorProp.ReturnValue in child) {
    child[AccessorProp.TagVariable](child[AccessorProp.ReturnValue]);
  }
};
