import { PatchKey } from "../../common/types";
import { _html } from "../dom";
import { patchers } from "./apply";

patchers[PatchKey.Html] = (scope, accessor, value) =>
  _html(scope, value, accessor);
