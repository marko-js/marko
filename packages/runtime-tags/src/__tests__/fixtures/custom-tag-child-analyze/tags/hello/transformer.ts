import type * as types from "@marko/compiler/types";
import { loadFileForTag } from "@marko/compiler/babel-utils";

export default (helloTag: types.NodePath<types.MarkoTag>, t: typeof types) => {
  const messageTag = (helloTag as any).getNextSibling();
  helloTag.insertAfter(
    t.markoText(`${readFileText(helloTag)} ${readFileText(messageTag)}`),
  );
  helloTag.remove();
  messageTag.remove();
};

function readFileText(tag: types.NodePath<types.MarkoTag>) {
  const file = loadFileForTag(tag)!;
  return (file.ast.program.body[0] as types.MarkoText).value;
}
