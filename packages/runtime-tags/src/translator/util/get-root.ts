import type * as t from "@marko/compiler/types";

import isInvokedFunction from "./is-invoked-function";

export type MarkoRootPath = t.NodePath<
  | t.MarkoTag
  | t.MarkoTagBody
  | t.MarkoAttribute
  | t.MarkoSpreadAttribute
  | t.MarkoScriptlet
  | t.MarkoPlaceholder
  | t.ExportNamedDeclaration
  | t.ExportDefaultDeclaration
>;

export function getMarkoRoot(path: t.NodePath<t.Node>) {
  let curPath: typeof path | null = path;
  do curPath = curPath.parentPath;
  while (curPath && !isMarkoRoot(curPath));
  return curPath;
}

export function getExprRoot(path: t.NodePath<t.Node>) {
  let curPath = path;
  while (!isMarkoRoot(curPath.parentPath!)) {
    curPath = curPath.parentPath!;
  }

  return curPath as t.NodePath<t.Node> & { parentPath: MarkoRootPath };
}

export function getFnRoot(path: t.NodePath<t.Node>) {
  let fnPath:
    | undefined
    | t.NodePath<
        | t.FunctionDeclaration
        | t.FunctionExpression
        | t.ArrowFunctionExpression
        | t.ObjectMember
      >;
  for (
    let curPath: t.NodePath | null = path;
    curPath && !isMarkoRoot(curPath);
    curPath = curPath.parentPath
  ) {
    if (isFunction(curPath)) {
      fnPath = curPath;
    } else {
      switch (curPath.type) {
        case "OptionalCallExpression":
        case "CallExpression":
        case "NewExpression":
          fnPath = undefined;
          break;
      }
    }
  }

  return fnPath;
}

export function getFnParent(path: t.NodePath<t.Node>) {
  for (
    let curPath: t.NodePath | null = path;
    curPath && !isMarkoRoot(curPath);
    curPath = curPath.parentPath
  ) {
    if (isFunction(curPath)) {
      return curPath;
    }
  }
}

// The function code in `fn` runs as: past each invoked where it is written, which runs as
// the code around it does; none when it runs while rendering.
export function getRunsAs(fn: ReturnType<typeof getFnParent>) {
  while (fn && isInvokedFunction(fn)) fn = getFnParent(fn.parentPath);
  return fn;
}

export function getDeclarationRoot(path: t.NodePath<t.Node>) {
  let declPath:
    | undefined
    | t.NodePath<t.FunctionDeclaration | t.VariableDeclaration>;
  for (
    let curPath: t.NodePath | null = path;
    curPath && !isMarkoRoot(curPath);
    curPath = curPath.parentPath
  ) {
    if (isFunctionOrVariableDeclaration(curPath)) {
      declPath = curPath;
    }
  }

  return declPath;
}

export function isMarkoRoot(path: t.NodePath<any>): path is MarkoRootPath {
  switch (path.type) {
    case "MarkoTag":
    case "MarkoTagBody":
    case "MarkoAttribute":
    case "MarkoSpreadAttribute":
    case "MarkoPlaceholder":
    case "MarkoScriptlet":
    case "ExportNamedDeclaration":
    case "ExportDefaultDeclaration":
      return true;
    default:
      return false;
  }
}

function isFunction(
  path: t.NodePath<t.Node>,
): path is t.NodePath<
  | t.FunctionDeclaration
  | t.FunctionExpression
  | t.ArrowFunctionExpression
  | t.ObjectMember
> {
  switch (path.type) {
    case "FunctionDeclaration":
      return !(path.node as t.FunctionDeclaration).declare;
    case "FunctionExpression":
    case "ArrowFunctionExpression":
    case "ObjectMethod":
      return true;
    default:
      return false;
  }
}

function isFunctionOrVariableDeclaration(
  path: t.NodePath<t.Node>,
): path is t.NodePath<t.FunctionDeclaration | t.VariableDeclaration> {
  switch (path.type) {
    case "FunctionDeclaration":
      return !(path.node as t.FunctionDeclaration).declare;
    case "VariableDeclaration":
      return true;
    default:
      return false;
  }
}
