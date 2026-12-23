import { isNativeTag } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import flushHead from "../util/flush-head";
import write from "../util/html-out-write";
import withPreviousLocation from "../util/with-previous-location";

export default function (path) {
  const {
    node,
    hub: { file },
  } = path;
  const nodes = [
    withPreviousLocation(write`<!${t.stringLiteral(node.value)}>`, node),
  ];

  if (file.markoOpts.linkAssets && isBeforeContent(path)) {
    nodes.push(flushHead(file));
  }

  path.replaceWithMultiple(nodes);
}

// Otherwise the assets are left for the `<head>` or `<body>`, which may be in
// another template.
function isBeforeContent(path) {
  let next = path.getNextSibling();
  while (next.node && !next.isMarkoTag()) {
    next = next.getNextSibling();
  }

  return (
    next.node &&
    isNativeTag(next) &&
    !/^(?:html|head|body)$/.test(next.node.name.value)
  );
}
