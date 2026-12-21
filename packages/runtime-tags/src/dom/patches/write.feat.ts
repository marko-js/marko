import { PatchKey } from "../../common/types";
import { patchers } from "./apply";

// Plain patched writes, shared by every feat whose entries carry them.
patchers[PatchKey.Write] = (scope, accessor, value) =>
  (scope[accessor] = value);
