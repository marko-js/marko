import { PatchKey } from "../../common/types";
import { _attr_style_item } from "../dom";
import { setupPatchers, patchers } from "./apply";

setupPatchers[PatchKey.AttrStyleItem] = patchers[PatchKey.AttrStyleItem] = (
  scope,
  accessorAndName,
  value,
) => {
  const sep = accessorAndName.indexOf(MARKO_DEBUG ? " " : "$");
  _attr_style_item(
    scope[accessorAndName.slice(0, sep)] as HTMLElement,
    accessorAndName.slice(sep + 1),
    value,
  );
};
