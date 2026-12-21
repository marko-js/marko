import { PatchKey } from "../../common/types";
import { patchers, patchFills } from "./apply";

patchers[PatchKey.Fill] = (scope, key, value) => patchFills[key](scope, value);
