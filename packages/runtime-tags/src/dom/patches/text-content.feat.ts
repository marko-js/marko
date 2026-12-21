import { PatchKey } from "../../common/types";
import { _text_content } from "../dom";
import { patchers } from "./apply";

patchers[PatchKey.TextContent] = (scope, accessor, value) =>
  _text_content(scope[accessor] as ParentNode, value);
