import { PatchKey } from "../../common/types";
import { _text } from "../dom";
import { setupPatchers, patchers, unchangedReadError } from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Text]: string | number;
  }
}

// A resident module may have rendered the value already: only a change writes.
setupPatchers[PatchKey.Text] = patchers[PatchKey.Text] = (
  scope,
  accessor,
  value,
) => {
  // The page marks every text a patch writes; a scope holding none at the accessor
  // is a dynamic tag the page renders otherwise (a tag where the patch has none).
  if (MARKO_DEBUG && !scope[accessor]) {
    throw unchangedReadError(
      "writes text to a node the page does not hold",
      "a dynamic tag's name",
    );
  }
  return _text(scope[accessor] as Text, value);
};
