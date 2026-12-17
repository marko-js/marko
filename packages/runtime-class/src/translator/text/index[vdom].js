import { decodeHTML } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import write from "../util/vdom-out-write";
import withPreviousLocation from "../util/with-previous-location";

export default function (path) {
  const { node } = path;

  path.replaceWith(
    withPreviousLocation(
      write(
        "t",
        t.stringLiteral(decodeHTML(node.value)),
        path.hub.file._componentInstanceIdentifier,
      ),
      node,
    ),
  );
}
