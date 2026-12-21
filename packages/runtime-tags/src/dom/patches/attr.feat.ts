import { PatchKey } from "../../common/types";
import { setAttribute } from "../dom";
import { patchers } from "./apply";

declare module "./apply" {
  interface PatchValues {
    // A normalized value; `undefined` removes the attribute.
    [PatchKey.Attr]: string | undefined;
  }
}

patchers[PatchKey.Attr] = (scope, accessorAndName, value) => {
  const sep = accessorAndName.indexOf(MARKO_DEBUG ? " " : "$");
  setAttribute(
    scope[sep < 0 ? "a" : accessorAndName.slice(0, sep)] as Element,
    accessorAndName.slice(sep + 1),
    value,
  );
};
