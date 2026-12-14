import { PatchKey } from "../../common/types";
import { _style_rule_item } from "../dom";
import { setupPatchers, patchers } from "./apply";

setupPatchers[PatchKey.Style] = patchers[PatchKey.Style] = (
  scope,
  accessorAndName,
  value,
) => {
  const at = accessorAndName.indexOf(MARKO_DEBUG ? " " : "$");
  _style_rule_item(
    scope[accessorAndName.slice(0, at)] as HTMLStyleElement,
    accessorAndName.slice(at + 1),
    value,
  );
};
