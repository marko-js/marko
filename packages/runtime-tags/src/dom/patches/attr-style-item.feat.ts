import { PatchKey } from "../../common/types";
import { _attr_style_item } from "../dom";
import { patchers } from "./apply";

patchers[PatchKey.AttrStyleItem] = (scope, accessorAndName, value) => {
  const sep = accessorAndName.indexOf(MARKO_DEBUG ? " " : "$");
  _attr_style_item(
    scope[accessorAndName.slice(0, sep)] as HTMLElement,
    accessorAndName.slice(sep + 1),
    value,
  );
};
