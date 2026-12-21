import { getProgram } from "@marko/compiler/babel-utils";
import { isTranslating } from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";

import { insertStatementBefore } from "./replace-with-statements";
import type { Section } from "./sections";
import { createOutputMap, createOutputRecord } from "./state";

const kUidCounts = Symbol("uid counts");
declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    [kUidCounts]?: Map<string, number>;
  }
}

// Counts live on the analyzed program so a re-analysis starts over, and each
// translate continues a copy so dom and html do not affect each other.
const getUidCounts = createOutputRecord(() => {
  const program = getProgram();
  const counts = ((program.node.extra ??= {})[kUidCounts] ??=
    getInitialCounts(program));
  return isTranslating() ? new Map(counts) : counts;
});

export function generateUid(name = "") {
  name = name.replace(/^[^a-z$_]|[^a-z$_0-9]/gi, "") || "temp";
  name = /^\$?(.*?)\d*$/.exec(name)?.[1] || name;
  const counts = getUidCounts();
  const i = (counts.get(name) || 0) + 1;
  counts.set(name, i);
  return `$${i > 1 ? name + i : name}`;
}

export function generateUidIdentifier(name?: string) {
  return t.identifier(generateUid(name));
}

// A `const` before the tag holding `expr`, read through the identifier returned.
export function declareConstBefore(
  tag: t.NodePath<t.MarkoTag>,
  name: string,
  expr: t.Expression,
) {
  const id = generateUidIdentifier(name);
  insertStatementBefore(
    tag,
    t.variableDeclaration("const", [t.variableDeclarator(id, expr)]),
  );
  return id;
}

const sharedUIDs = createOutputMap<string, string>();
export function ensureSharedUid(name: string, section?: Section) {
  const nameKey = section ? `${section.id}:${name}` : name;
  let uniqueName = sharedUIDs.get(nameKey);
  if (!uniqueName) {
    uniqueName = generateUid(name);
    sharedUIDs.set(nameKey, uniqueName);
  }

  return uniqueName;
}

// A parameter nothing reads, for a generated arrow that would take none:
// `e=>` minifies a byte under `()=>`.
export function getUnusedParamIdentifier() {
  return t.identifier(ensureSharedUid("_"));
}

export function hasSharedUid(name: string) {
  return sharedUIDs.has(name);
}

function getInitialCounts(program: t.NodePath<t.Program>) {
  const counts = new Map<string, number>();
  const countName = (name: string) => {
    const match = /^\$(.*?)([1-9]\d*)?$/.exec(name);
    if (match) {
      const name = match[1];
      const count = match[2] ? +match[2] + 1 : 1;
      counts.set(name, Math.max(counts.get(name) || 0, count));
    }
  };

  // Babel's crawl records every name read but never declared in `globals`,
  // and every name a scope declares in `references`.
  for (const name in program.scope.globals) {
    countName(name);
  }

  for (const name in program.scope.references) {
    countName(name);
  }

  return counts;
}
