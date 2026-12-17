import * as t from "@marko/compiler/types";

import write from "../util/html-out-write";
import withPreviousLocation from "../util/with-previous-location";

export default function (path) {
  const { node } = path;

  path.replaceWith(
    withPreviousLocation(
      write`<![CDATA[${t.stringLiteral(node.value)}]]>`,
      node,
    ),
  );
}
