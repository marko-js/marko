import path from "path";

import { loadModule } from "@marko/compiler/internal/translator";

import { getClassState } from "../../util/get-component-files";

const startOffset = "module-code".length;

export default function (tag) {
  const {
    hub: { file },
    node: { rawValue },
  } = tag;
  const dirname = path.dirname(file.opts.filename);
  const relativeRequire = (entry) => loadModule(entry, dirname);
  // oxlint-disable-next-line no-eval -- <parse-module-code> evaluates template-declared module code
  const fn = eval(rawValue.slice(startOffset));
  const source = fn(relativeRequire, file.markoOpts);
  getClassState(file).moduleCode = source;
}
