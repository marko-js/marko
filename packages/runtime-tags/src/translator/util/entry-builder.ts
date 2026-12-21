import {
  resolveRelativePath,
  type TemplateFile,
} from "@marko/compiler/babel-utils";
import {
  type EntryKind,
  addFileDependency,
  createFileState,
  getAnalyzedFiles,
  resolveEntryImport,
} from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";

import { type Asset, emitAssetImport } from "./asset-imports";
import { hasClassResume } from "./class-hydration";
import { getReadyId, validateRuntimeId } from "./marko-config";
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
  assets: Set<Asset>;
  /** Assets that arrive through a bundled template's imports; the entry
   * imports them itself only when it links nothing (a server only page). */
  bundledAssets: Set<Asset>;
  /** The most eager way each file has been reached. */
  visited: Map<string, Reach>;
  /** Lazy children of reached patch templates, by ready id, for a flush to
   * load; the entry registers them, as a module's own would bundle them. */
  lazyLoads: Map<string, string> | undefined;
}
/** How a file was reached: 0 eagerly, 1 below a bundled template, 2 only
 * within a lazy subtree. Lower is more eager, so `seen <= reach` means it was
 * already visited at least as eagerly and is skipped; a file reached more
 * eagerly than before is re-visited, since it may then own assets or a root. */
export type Reach = 0 | 1 | 2;
export type VisitChild = (file: TemplateFile, reach?: Reach) => void;
const getEntryState = createFileState<EntryState>((entryFile) => ({
  init: false,
  hasClientStatement: false,
  lazy: false,
  bundledDepth: 0,
  lazyDepth: 0,
  roots: [],
  assets: new Set(),
  bundledAssets: new Set(),
  visited: createVisited(entryFile),
  lazyLoads: undefined,
}));

// The generated arrows bind only a throwaway $_, in a module with no template bindings.
const builder = {
  build(
    entryFile: t.BabelFile,
    template: TemplateFile,
    kind: EntryKind,
  ): t.Statement[] {
    validateRuntimeId();
    if (kind === "client") {
      builder.visit(template, entryFile);
      return builder.finish(entryFile, template);
    }
    const { filename, markoOpts } = entryFile;
    const { runtimeId } = markoOpts;
    if (kind === "load") {
      const readyId = getReadyId(entryFile)!;
      // A patch waiting on this chunk must also hear about failure in production.
      const report = !markoOpts.optimize || !!markoOpts.patches;
      return [
        t.importDeclaration(
          [
            t.importSpecifier(t.identifier("ready"), t.identifier("ready")),
            ...(report
              ? [
                  t.importSpecifier(
                    t.identifier("readyFailed"),
                    t.identifier("readyFailed"),
                  ),
                ]
              : []),
          ],
          t.stringLiteral(getRuntimePath("dom")),
        ),
        // Dynamic so the template stays mergeable with its virtual signal
        // chunks; a static import splits it out, adding a chunk and bytes.
        t.expressionStatement(
          dynamicImport(
            resolveRelativePath(entryFile, filename),
            t.arrowFunctionExpression(
              [t.identifier("$_")],
              t.callExpression(t.identifier("ready"), [
                t.stringLiteral(readyId),
              ]),
            ),
            report &&
              t.arrowFunctionExpression(
                [t.identifier("$_")],
                t.callExpression(t.identifier("readyFailed"), [
                  t.stringLiteral(readyId),
                ]),
              ),
          ),
        ),
      ];
    }
    const relativeImport = resolveRelativePath(entryFile, filename);
    const templateId = template.metadata.marko.id;
    const pageAssetArgs = [
      t.identifier("template"),
      t.identifier("flush"),
      t.stringLiteral(templateId),
    ];
    if (runtimeId) {
      pageAssetArgs.push(t.stringLiteral(runtimeId));
    }
    (entryFile.metadata.marko.entries ||= []).push({
      kind: "client",
      file: filename,
      id: templateId,
    });
    return [
      t.importDeclaration(
        [t.importSpecifier(t.identifier("flush"), t.identifier("flush"))],
        t.stringLiteral(markoOpts.linkAssets!),
      ),
      t.importDeclaration(
        [t.importDefaultSpecifier(t.identifier("template"))],
        t.stringLiteral(relativeImport),
      ),
      t.importDeclaration(
        [
          t.importSpecifier(
            t.identifier("withPageAssets"),
            t.identifier("withPageAssets"),
          ),
        ],
        t.stringLiteral(getRuntimePath("html")),
      ),
      t.exportAllDeclaration(t.stringLiteral(relativeImport)),
      t.exportDefaultDeclaration(
        t.callExpression(t.identifier("withPageAssets"), pageAssetArgs),
      ),
    ];
  },
  hasInit() {
    return getEntryState().init;
  },
  hasClientWork() {
    const state = getEntryState();
    return (
      state.init ||
      state.hasClientStatement ||
      state.assets.size ||
      state.bundledAssets.size
    );
  },
  finish(entryFile: t.BabelFile, template: TemplateFile, exportInit?: boolean) {
    const state = getEntryState();
    const body: t.Statement[] = [];
    const isPage =
      template.ast.program.extra.page ||
      !entryFile.markoOpts.linkAssets ||
      entryFile.metadata.marko.api === "class";
    const initHelper: DOMRuntimeHelpers = isPage ? "init" : "initEmbedded";

    // Client assets (styles, css imports, etc) of a template the bundle does
    // not link are imported directly, so that static routes still ship them.
    addAssetImports(body, state.assets);

    // A patch page's patches apply against the runtime, so its entry
    // initializes it even with no client code, where it links no root.
    const links = state.init || state.hasClientStatement;
    const init = state.init || entryFile.markoOpts.patches;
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

      // Only a patch page collects lazy loads (a flush can reveal a lazy
      // child the client never rendered).
      const { lazyLoads } = state;
      if (lazyLoads) {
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
                  [t.identifier("$_")],
                  dynamicImport(
                    request,
                    t.arrowFunctionExpression(
                      [t.identifier("$_")],
                      t.numericLiteral(0),
                    ),
                  ),
                ),
              ]),
            ),
          );
        }
      }
    }

    if (links) {
      for (const root of state.roots) {
        body.push(t.importDeclaration([], t.stringLiteral(root)));
      }
    } else {
      // Without a root module the entry must load its assets itself.
      addAssetImports(body, state.bundledAssets);
    }

    if (!init) {
      // Client statements ran when the modules above loaded; with nothing
      // to resume there is no runtime to initialize.
      if (exportInit) {
        body.push(
          t.exportDefaultDeclaration(
            t.arrowFunctionExpression(
              [t.identifier("$_")],
              t.blockStatement([]),
            ),
          ),
        );
      }
      return body;
    }

    const { runtimeId } = entryFile.markoOpts;
    const readyId = !isPage && template.metadata.marko.id;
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
            t.arrowFunctionExpression([t.identifier("$_")], initExpression),
          )
        : t.expressionStatement(initExpression),
    );
    return body;
  },
  // Recurses into each reachable template, re-visiting a file reached more
  // eagerly than before, since only then can it become a root or own assets.
  // The interop entry passes a `visitChild` to dispatch each file itself.
  visit(
    file: TemplateFile,
    entryFile: t.BabelFile,
    visitChild: VisitChild = (childFile, reach = 0) => {
      if (markReached(getEntryState().visited, childFile, reach)) {
        builder.visit(childFile, entryFile);
      }
    },
  ) {
    const state = getEntryState();
    const programExtra = file.ast.program.extra;
    const { assets: assetImports, loadImports } = programExtra;

    const init =
      !!programExtra.isInteractive ||
      (!!programExtra.classTags &&
        hasClassResume(file, programExtra.classTags));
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
      state.roots.push(resolveEntryImport(file, file.filename));
    }

    // Collected during analyze (styles, css imports, etc).
    const assets =
      isRoot || state.bundledDepth ? state.bundledAssets : state.assets;
    if (assetImports && !state.lazyDepth) {
      for (const request of assetImports) {
        assets.add(
          typeof request === "string"
            ? resolveEntryImport(file, request)
            : request,
        );
      }
    }
    // The runtime features it links, a lazy child's too: a flush may reveal it.
    if (programExtra.runtimeFeatures)
      for (const feature of programExtra.runtimeFeatures) {
        assets.add(getRuntimeFeaturePath(feature));
      }

    if (isRoot) state.bundledDepth++;
    for (const childFile of getAnalyzedFiles(file)) {
      if (!childFile) continue;
      // A lazily imported subtree is loaded by its own load entry, never here.
      const lazy = loadImports?.has(childFile.filename);
      if (lazy) {
        if (entryFile.markoOpts.patches)
          (state.lazyLoads ??= new Map()).set(
            getReadyId(childFile)!,
            resolveEntryImport(file, childFile.filename),
          );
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

function addAssetImports(body: t.Statement[], assets: Set<Asset>) {
  for (const asset of assets) {
    const request = emitAssetImport(asset);
    if (request) body.push(t.importDeclaration([], t.stringLiteral(request)));
  }
}

// How eagerly each file has been reached, by filename, starting with the entry itself.
export function createVisited(entryFile: t.BabelFile) {
  return new Map<string, Reach>([[entryFile.opts.filename as string, 0]]);
}

// Records a file reached more eagerly than before, which it then visits again.
export function markReached(
  visited: Map<string, Reach>,
  file: TemplateFile,
  reach: Reach,
) {
  const { filename } = file;
  const seen = visited.get(filename);
  if (seen !== undefined && seen <= reach) return false;
  visited.set(filename, reach);
  if (seen === undefined) addFileDependency(file);
  return true;
}
