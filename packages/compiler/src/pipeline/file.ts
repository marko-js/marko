import { NodePath, type types as t } from "@marko/compiler/internal/babel";

import { buildNodeError } from "../util/build-code-frame";
import type { CompileFile, FileOpts, AnalysisOpts } from "../util/compile-file";

/** A template's file, with what translators read of Babel's own. It is its paths' hub. */
export class MarkoFile implements t.HubInterface {
  opts: FileOpts;
  declare markoOpts: AnalysisOpts;
  filename: string;
  code: string;
  ast: t.File;
  metadata = {} as CompileFile["metadata"];
  // Babel's `File` keeps a separate hub; Marko's code reaches the file through `hub.file`.
  hub = this;
  file = this;
  #path: t.NodePath<t.Program> | undefined;

  constructor(opts: FileOpts, code: string, ast: t.File) {
    this.opts = opts;
    this.filename = opts.filename;
    this.code = code;
    this.ast = ast;
  }

  // Entry builders emit statements without traversing the template or needing scopes.
  get path(): t.NodePath<t.Program> {
    return (this.#path ??= NodePath.get({
      hub: this,
      parentPath: null,
      parent: this.ast,
      container: this.ast,
      key: "program",
    }).setContext() as t.NodePath<t.Program>);
  }

  get scope() {
    return this.path.scope;
  }

  getCode() {
    return this.code;
  }

  getScope() {
    return this.path.scope;
  }

  buildError(node: t.Node | null | undefined, msg: string) {
    return this.buildCodeFrameError(node, msg);
  }

  addHelper(): never {
    throw new Error("addHelper is not supported during a Marko transform");
  }

  buildCodeFrameError(node: t.Node | null | undefined, msg: string) {
    return buildNodeError(this, node, msg);
  }
}
