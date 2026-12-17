import type * as t from "@marko/compiler/types";
export default function isStatic(path: t.NodePath<any>) {
  return (
    path.isImportDeclaration() ||
    path.isExportDeclaration() ||
    path.isMarkoScriptlet({ static: true })
  );
}
