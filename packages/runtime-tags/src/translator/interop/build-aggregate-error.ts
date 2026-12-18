import path from "path";

import type { TemplateFile } from "@marko/compiler/babel-utils";
import { codeFrameColumns } from "@marko/compiler/internal/babel";
import type * as t from "@marko/compiler/types";

// Paths are relative to the working directory, as the compiler's code frames are.
const cwd = typeof process === "object" ? process.cwd() : "/";

export function buildAggregateError(
  file: t.BabelFile | TemplateFile,
  rootMsg: string,
  ...features: [string, t.Node][]
) {
  const err = new SyntaxError();
  const fileName = path.relative(cwd, file.filename);
  const finalMsg = `${rootMsg}:\n\n${features
    .map(
      ([msg, node]) =>
        `${msg} at ${getFileNameWithLoc(fileName, node)}:\n${getFrame(file, node)}`,
    )
    .join("\n\n")}`;

  if (!(typeof process === "object" && "MARKO_DEBUG" in process.env)) {
    err.stack = finalMsg;
  }

  // Prevent babel from changing our error message.
  Object.defineProperty(err, "message", {
    get() {
      return finalMsg;
    },
    set() {},
  });

  return err;
}

function getFrame(file: t.BabelFile | TemplateFile, { loc }: t.Node) {
  return loc
    ? codeFrameColumns(file.code, {
        start: {
          line: loc.start.line,
          column: loc.start.column + 1,
        },
        end:
          loc.end && loc.start.line === loc.end.line
            ? {
                line: loc.end.line,
                column: loc.end.column + 1,
              }
            : undefined,
      })
    : "";
}

function getFileNameWithLoc(fileName: string, { loc }: t.Node) {
  if (loc) {
    return `${fileName}(${loc.start.line},${loc.start.column + 1})`;
  }

  return fileName;
}
