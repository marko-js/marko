import { File, type types as t } from "@marko/compiler/internal/babel";

import { buildNodeError } from "../util/build-code-frame";

export class MarkoFile extends File {
  addHelper(): never {
    throw new Error("addHelper is not supported during a Marko transform");
  }

  buildCodeFrameError(node: t.Node | null | undefined, msg: string) {
    return buildNodeError(this, node, msg);
  }
}
