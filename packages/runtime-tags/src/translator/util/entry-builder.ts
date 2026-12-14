import path from "path";

import {
  getTemplateId,
  resolveRelativePath,
  type TemplateFile,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { getUnusedParamIdentifier } from "./generate-uid";
import { getReadyId } from "./marko-config";
import {
  type DOMRuntimeHelpers,
  dynamicImport,
  getRuntimeFeatureImport,
  getRuntimeFeaturePath,
  getRuntimePath,
} from "./runtime";

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    isInteractive?: boolean;
    hasClientStatement?: boolean;
    page?: boolean;
  }
}

interface EntryState {
  init: boolean;
  hasClientStatement: boolean;
  /** Whether a reached template lazily imports another. */
  lazy: boolean;
  /** Depth of enclosing templates whose modules the bundle already loads:
   * below a root everything arrives through its imports, and a lazy subtree
   * is loaded by its own load entry. */
  bundledDepth: number;
  /** Depth of enclosing lazy imports, whose load entries bring their assets. */
  lazyDepth: number;
  roots: string[];
  /** Assets of templates the bundle never loads; the entry imports them. */
  assets: Set<string>;
  /** Assets that arrive through a bundled template's imports; the entry
   * imports them itself only when it links nothing (a server only page). */
  bundledAssets: Set<string>;
  /** The most eager way each file has been reached. */
  visited: Map<string, Reach>;
  /** Lazy children of reached patch templates, by ready id, for a flush to
   * load; the entry registers them, as a module's own would bundle them. */
  lazyLoads: Map<string, string>;
}
/** How a file was reached: 0 eagerly, 1 below a bundled template, 2 only
 * within a lazy subtree. Lower is more eager, so `seen <= reach` means it was
 * already visited at least as eagerly and is skipped; a file reached more
 * eagerly than before is re-visited, since it may then own assets or a root. */
export type Reach = 0 | 1 | 2;
type EntryFile = t.BabelFile & {
  [kState]?: EntryState;
};
export type VisitChild = (file: TemplateFile, reach?: Reach) => void;
const kState: unique symbol = Symbol();

const builder = {
  build(entryFile: EntryFile, exportInit?: boolean) {
    const state = entryFile[kState];
    assertVisited(entryFile, state);
    const body: t.Statement[] = [];
    const isPage =
      entryFile.path.node.extra.page ||
      !entryFile.markoOpts.linkAssets ||
      entryFile.metadata.marko.api === "class";
    const initHelper: DOMRuntimeHelpers = isPage ? "init" : "initEmbedded";

    // Client assets (styles, css imports, etc) of a template the bundle does
    // not link are imported directly, so that static routes still ship them.
    for (const asset of state.assets) {
      body.push(t.importDeclaration([], t.stringLiteral(asset)));
    }

    // A patch page's patches apply against the runtime, so its entry
    // initializes it even with no client code, where it links no root.
    const links = state.init || state.hasClientStatement;
    const init = state.init || entryFile.markoOpts.patches;
    if (init || state.hasClientStatement) {
      if (init) {
        body.push(
          t.importDeclaration(
            [
              t.importSpecifier(
                t.identifier(initHelper),
                t.identifier(initHelper),
              ),
            ],
            t.stringLiteral(getRuntimePath("dom")),
          ),
        );
        if (state.lazy) {
          body.push(getRuntimeFeatureImport("lazy"));
          // A flush revealing a lazy child waits for its module, interactive
          // or not: a patch page always initializes.
          if (entryFile.markoOpts.patches) {
            body.push(getRuntimeFeatureImport("patches/ready"));
          }
        }
      }

      // Only a patch page collects lazy loads (a flush can reveal a lazy
      // child the client never rendered).
      const { lazyLoads } = state;
      if (lazyLoads.size) {
        body.push(
          t.importDeclaration(
            [
              t.importSpecifier(
                t.identifier("_load_lazy"),
                t.identifier("_load_lazy"),
              ),
            ],
            t.stringLiteral(getRuntimePath("dom")),
          ),
        );
        for (const [readyId, request] of lazyLoads) {
          body.push(
            t.expressionStatement(
              t.callExpression(t.identifier("_load_lazy"), [
                t.stringLiteral(readyId),
                // `.then(_ => 0)` drops the namespace, so the bundler keeps
                // the registrations alone (no export, no render).
                t.arrowFunctionExpression(
                  [getUnusedParamIdentifier()],
                  dynamicImport(
                    request,
                    t.arrowFunctionExpression(
                      [getUnusedParamIdentifier()],
                      t.numericLiteral(0),
                    ),
                  ),
                ),
              ]),
            ),
          );
        }
      }

      // The topmost templates with client side work or resumes; everything
      // below one of them (and its client assets) arrives through its imports.
      if (links) {
        for (const root of state.roots) {
          body.push(t.importDeclaration([], t.stringLiteral(root)));
        }
      } else {
        // Patches create and fill from data alone; what their templates link
        // still loads.
        for (const asset of state.bundledAssets) {
          body.push(t.importDeclaration([], t.stringLiteral(asset)));
        }
      }
    } else {
      // A server only page has no runtime to initialize, so nothing loads
      // the assets of the templates below it either.
      for (const asset of state.bundledAssets) {
        body.push(t.importDeclaration([], t.stringLiteral(asset)));
      }
    }

    if (!init) {
      // Client statements ran when the modules above loaded; with nothing
      // to resume there is no runtime to initialize.
      if (exportInit) {
        body.push(
          t.exportDefaultDeclaration(
            t.arrowFunctionExpression(
              [getUnusedParamIdentifier()],
              t.blockStatement([]),
            ),
          ),
        );
      }
      return body;
    }

    const { runtimeId } = entryFile.markoOpts;
    const readyId =
      !isPage && getTemplateId(entryFile.markoOpts, entryFile.opts.filename);
    const initExpression = t.callExpression(
      t.identifier(initHelper),
      readyId
        ? runtimeId
          ? [t.stringLiteral(readyId), t.stringLiteral(runtimeId)]
          : [t.stringLiteral(readyId)]
        : runtimeId
          ? [t.stringLiteral(runtimeId)]
          : [],
    );

    body.push(
      exportInit
        ? t.exportDefaultDeclaration(
            t.arrowFunctionExpression(
              [getUnusedParamIdentifier()],
              initExpression,
            ),
          )
        : t.expressionStatement(initExpression),
    );
    return body;
  },
  // Recurses into each reachable template, re-visiting a file reached more
  // eagerly than before, since only then can it become a root or own assets.
  // The interop entry passes a `visitChild` to dispatch each file itself.
  visit(
    file: t.BabelFile | TemplateFile,
    entryFile: EntryFile,
    visitChild: VisitChild = (childFile, reach = 0) => {
      if (
        markReached(entryFile, entryFile[kState]!.visited, childFile, reach)
      ) {
        builder.visit(childFile, entryFile);
      }
    },
  ) {
    const state: EntryState = (entryFile[kState] ||= {
      init: false,
      hasClientStatement: false,
      lazy: false,
      bundledDepth: 0,
      lazyDepth: 0,
      roots: [],
      assets: new Set(),
      bundledAssets: new Set(),
      visited: createVisited(entryFile),
      lazyLoads: new Map(),
    });
    const programExtra = file.ast.program.extra;
    const { assetImports } = file.metadata.marko;
    const { loadImports } = programExtra;

    const init = !!programExtra.isInteractive;
    const hasClientStatement = !!programExtra.hasClientStatement;
    // The topmost templates with client side work or resumes are what the
    // bundle links; everything below one of them arrives through its imports.
    const isRoot =
      !state.bundledDepth &&
      (init || hasClientStatement || !!programExtra.hasResumes);

    state.init ||= init;
    state.hasClientStatement ||= hasClientStatement;
    state.lazy ||= !!loadImports;
    if (isRoot) {
      state.roots.push(resolveRelativePath(entryFile, file.filename));
    }

    // Collected during analyze (styles, css imports, etc).
    const assets =
      isRoot || state.bundledDepth ? state.bundledAssets : state.assets;
    if (assetImports && !state.lazyDepth) {
      for (const request of assetImports) {
        assets.add(resolveRelativeToEntry(entryFile, file, request));
      }
    }
    // The runtime features it links, a lazy child's too: a flush may reveal it.
    if (programExtra.runtimeFeatures)
      for (const feature of programExtra.runtimeFeatures) {
        assets.add(getRuntimeFeaturePath(feature));
      }

    // The templates its analysis loaded, which the compiler keeps on the file.
    const analyzedFiles: ReadonlyMap<string, TemplateFile> = (file as any)
      .___analyzedFiles;
    // A flush revealing a lazy child needs its module: the entry registers
    // the loader.
    if (entryFile.markoOpts.patches) {
      if (loadImports)
        for (const tag of loadImports) {
          state.lazyLoads.set(
            getReadyId(analyzedFiles.get(tag)!)!,
            resolveRelativeToEntry(entryFile, file, tag),
          );
        }
    }

    if (isRoot) state.bundledDepth++;
    for (const [filename, childFile] of analyzedFiles) {
      // A lazily imported subtree is loaded by its own load entry, never here.
      const lazy = loadImports?.has(filename);
      if (lazy) {
        state.bundledDepth++;
        state.lazyDepth++;
      }
      visitChild(childFile, state.lazyDepth ? 2 : state.bundledDepth ? 1 : 0);
      if (lazy) {
        state.bundledDepth--;
        state.lazyDepth--;
      }
    }
    if (isRoot) state.bundledDepth--;
  },
};

export default builder;

// A template whose page links its roots' modules: one with client side work or
// a client statement.
export function hasClientWork(programExtra: t.ProgramExtra) {
  return !!(programExtra.isInteractive || programExtra.hasClientStatement);
}

export function assertVisited<S>(
  entryFile: t.BabelFile,
  state: S | undefined,
): asserts state is S {
  if (!state) {
    throw entryFile.path.buildCodeFrameError(
      "Unable to build resume code, no files were visited before finalizing the build",
    );
  }
}

// How eagerly each file has been reached, by filename, starting with the entry itself.
export function createVisited(entryFile: t.BabelFile) {
  return new Map<string, Reach>([[entryFile.opts.filename as string, 0]]);
}

function resolveRelativeToEntry(
  entryFile: t.BabelFile,
  file: t.BabelFile | TemplateFile,
  req: string,
) {
  return resolveRelativePath(
    entryFile,
    file === entryFile || req[0] !== "."
      ? req
      : path.join(file.filename, "..", req),
  );
}

// Records a file reached more eagerly than before, which it then visits again.
export function markReached(
  entryFile: t.BabelFile,
  visited: Map<string, Reach>,
  file: TemplateFile,
  reach: Reach,
) {
  const { filename } = file;
  const seen = visited.get(filename);
  if (seen !== undefined && seen <= reach) return false;
  visited.set(filename, reach);
  // The entry reads its analysis, so lists it as the compiler lists one it loads.
  ((entryFile.metadata.marko as any).analyzedTags ||= new Set()).add(filename);
  return true;
}
