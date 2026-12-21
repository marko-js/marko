import path from "path";

import type { TemplateFile } from "@marko/compiler/babel-utils";
import {
  type EntryBuilder,
  createFileState,
  resolveEntryImport,
  resolveVirtualProgram,
} from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";

import {
  createVisited,
  markReached,
  type Reach,
  type VisitChild,
} from "../util/entry-builder";
import { validateRuntimeId } from "../util/marko-config";
import { getCompatRuntimeFile } from "../util/runtime";
import { isTagsAPI } from "./feature-detection";
import { type MergedHook, mergeObjects, OUT_GLOBAL } from "./index";
import migrateOutGlobal from "./out-global";

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    /** A Class API template that registers hoisted handlers for Tags resume. */
    resumesClassFns?: boolean;
    /** A Class API template whose Tags child revives through the compat runtime. */
    resumesCompat?: boolean;
  }
}

/** What an interop translator's id names: a visitor, or a hook it merged from each translator's. */
export function load(
  id: string,
  translate5: any,
  translate6: any,
  hooks: MergedHook[],
): unknown {
  switch (id) {
    case "transform":
    case "analyze":
    case "translate":
      return mergeVisitors(
        visitorsOf(translate5, id),
        visitorsOf(translate6, id),
      );
    case "entry":
      return createEntryBuilder(
        translate5.load("entry"),
        translate6.load("entry"),
      );
  }
  const [kind, hook5, hook6, load5, load6] =
    hooks[+id.slice(id.indexOf(":") + 1)];
  // A hook named by id loads through its taglib's loader.
  const value5 = typeof hook5 === "string" ? load5!(hook5) : hook5;
  const value6 =
    hook6 === OUT_GLOBAL
      ? migrateOutGlobal
      : typeof hook6 === "string"
        ? load6!(hook6)
        : hook6;
  return kind === "visitor"
    ? mergeVisitors(normalizeVisitor(value5), normalizeVisitor(value6))
    : mergeVisit(normalizeVisit(value5), normalizeVisit(value6));
}

// A translator's visitors: those it exports, else those its `load` gives.
function visitorsOf(translator: any, kind: string) {
  return translator[kind] ?? translator.load?.(kind);
}

function createEntryBuilder(
  builder5: any,
  builder6: typeof import("../util/entry-builder").default,
): EntryBuilder {
  const getEntryState = createFileState(() => ({
    has5: false,
    has6: false,
    needsCompat: false,
    classFnFiles: new Set<string>(),
  }));
  const entryBuilder = {
    finish(entryFile: t.BabelFile, template: TemplateFile) {
      const state = getEntryState();

      if (state.has5) {
        // What crosses into a Tags child is revived only as the page initializes.
        const needsCompat =
          state.needsCompat && (builder5.hasInit() || builder6.hasInit());
        if (
          state.has6 &&
          (template.metadata.marko.api === "tags" ||
            needsCompat ||
            builder6.hasClientWork())
        ) {
          const filename = entryFile.opts.filename as string;
          const baseName = `./${path.basename(filename)}`;
          const importEntryProgram = (
            name: string,
            statements: t.Statement[],
          ) => {
            return t.importDeclaration(
              [t.importDefaultSpecifier(t.identifier(`init${name}`))],
              t.stringLiteral(
                resolveVirtualProgram(
                  `${baseName}.hydrate-${name}.js`,
                  statements,
                ),
              ),
            );
          };
          return [
            // What a Class template passes a Tags child resumes through the compat
            // runtime, which loads even where the browser skips that template.
            ...(needsCompat
              ? [
                  t.importDeclaration(
                    [],
                    t.stringLiteral(getCompatRuntimeFile()),
                  ),
                  ...Array.from(state.classFnFiles, (classFnFile) =>
                    t.importDeclaration([], t.stringLiteral(classFnFile)),
                  ),
                ]
              : []),
            importEntryProgram("6", builder6.finish(entryFile, template, true)),
            importEntryProgram("5", builder5.finish(entryFile, true)),
            t.expressionStatement(t.callExpression(t.identifier("init6"), [])),
            t.expressionStatement(t.callExpression(t.identifier("init5"), [])),
          ];
        } else {
          return builder5.finish(entryFile);
        }
      } else {
        return builder6.finish(entryFile, template);
      }
    },
    visit(file: TemplateFile, entryFile: t.BabelFile, visitChild: VisitChild) {
      const state = getEntryState();

      if (file.metadata.marko.api === "tags") {
        state.has6 = true;
        builder6.visit(file, entryFile, visitChild);
      } else {
        state.has5 = true;
        const programExtra = file.ast.program.extra;
        state.needsCompat ||= !!programExtra.resumesCompat;
        if (programExtra.resumesClassFns) {
          // Its Tags resume registrations run when the module itself loads.
          state.classFnFiles.add(resolveEntryImport(file, file.filename));
        }
        builder5.visit(file, entryFile, visitChild);
      }
    },
  };
  return {
    build(entryFile, template, kind) {
      const tags = template.metadata.marko.api === "tags";
      if (kind === "server") {
        return (tags ? builder6 : builder5).build(entryFile, template, kind);
      }
      if (kind === "load" && tags) {
        return builder6.build(entryFile, template, kind);
      }

      // Client entries and Class load entries hydrate the subtree.
      validateRuntimeId();
      // Mirrors the Tags builder's own traversal. The Class builder omits
      // the reach, so children inherit how their parent was reached.
      const visitedFiles = createVisited(entryFile);
      entryBuilder.visit(
        template,
        entryFile,
        function visitChild(file: TemplateFile, reach: Reach = 0) {
          if (markReached(visitedFiles, file, reach)) {
            entryBuilder.visit(file, entryFile, (childFile, childReach = 0) =>
              visitChild(childFile, childReach > reach ? childReach : reach),
            );
          }
        },
      );

      return entryBuilder.finish(entryFile, template);
    },
  };
}

function mergeVisitors(visitor5?: t.Visitor, visitor6?: t.Visitor) {
  return mergeObjects(visitor5, visitor6, (_, value5, value6) =>
    mergeVisit(value5, value6),
  );
}

function mergeVisit(
  visit5?: t.VisitNode<unknown, any>,
  visit6?: t.VisitNode<unknown, any>,
): undefined | t.VisitNode<unknown, t.Node> {
  const enter = mergeHook(getVisitorEnter(visit5), getVisitorEnter(visit6));
  const exit = mergeHook(getVisitorExit(visit5), getVisitorExit(visit6));
  return exit ? (enter ? { enter, exit } : { exit }) : enter;
}

function mergeHook(
  hook5: t.VisitNodeFunction<unknown, any> | undefined,
  hook6: t.VisitNodeFunction<unknown, any> | undefined,
): undefined | t.VisitNodeFunction<unknown, t.Node> {
  return (
    (hook5 || hook6) &&
    function (path, state) {
      return (isTagsAPI() ? hook6 : hook5)?.call(this, path, state);
    }
  );
}

function normalizeVisitor(visitor: any): t.Visitor | undefined {
  return visitor?.default ?? visitor;
}

function normalizeVisit(visitor: any): t.VisitNode<any, t.Node> | undefined {
  if (Array.isArray(visitor)) {
    throw new Error(
      "A core tag's hook must be a single visitor for the interop merge, not a list.",
    );
  }

  return typeof visitor === "function" ? visitor : normalizeVisitor(visitor);
}

function getVisitorEnter<A, B extends t.Node>(
  visit: t.VisitNode<A, B> | undefined,
): t.VisitNodeFunction<A, B> | undefined {
  return typeof visit === "function" ? visit : visit?.enter;
}

function getVisitorExit<A, B extends t.Node>(
  visit: t.VisitNode<A, B> | undefined,
): t.VisitNodeFunction<A, B> | undefined {
  return typeof visit === "object" ? visit?.exit : undefined;
}
