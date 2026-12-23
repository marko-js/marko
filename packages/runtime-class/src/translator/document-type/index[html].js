import * as t from "@marko/compiler/types";

import flushAssets from "../util/flush-assets";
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

  if (file.markoOpts.linkAssets) {
    nodes.push(flushAssets(file, "flushDoctype"));
  }

  path.replaceWithMultiple(nodes);
}
