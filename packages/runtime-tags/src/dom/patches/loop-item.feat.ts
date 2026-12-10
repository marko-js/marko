import { PatchKey, type Scope } from "../../common/types";
import { getLoopItem, patchers, patchScope } from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.LoopItem]: (number | Scope)[];
  }
}

// `[index, patch, …]`: items written after their loop's flush (a settling
// boundary), each a row the same response's Loop entry listed, at the index it gave.
patchers[PatchKey.LoopItem] = (scope, accessor, value) => {
  for (let i = 0; i < value.length; i += 2) {
    patchScope(
      value[i + 1] as Scope,
      getLoopItem(scope, accessor, value[i] as number)!,
    );
  }
};
