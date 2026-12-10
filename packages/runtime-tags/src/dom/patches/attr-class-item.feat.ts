import { PatchKey } from "../../common/types";
import { _attr_class_item } from "../dom";
import { setupPatchers, patchers } from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.AttrClassItem]: 0 | 1;
  }
}

setupPatchers[PatchKey.AttrClassItem] = patchers[PatchKey.AttrClassItem] = (
  scope,
  accessorAndName,
  value,
) => {
  const sep = accessorAndName.indexOf(MARKO_DEBUG ? " " : "$");
  _attr_class_item(
    scope[accessorAndName.slice(0, sep)] as Element,
    accessorAndName.slice(sep + 1),
    value,
  );
};
