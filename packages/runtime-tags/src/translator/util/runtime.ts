import { types as t } from "@marko/compiler";
import { getFile, getProgram, importNamed } from "@marko/compiler/babel-utils";

import type { Falsy } from "../../common/types";
import { isTranslate } from "./get-compile-stage";
import {
  getMarkoOpts,
  isOptimize,
  isOutputDOM,
  isOutputHTML,
  isPatch,
} from "./marko-config";
import runtimeInfo from "./runtime-info";
import { createOutputSet } from "./state";

type DOMExports = typeof import("../../dom/patch");
type HTMLExports = typeof import("../../html/patch");
export type DOMRuntimeHelpers = Exclude<keyof DOMExports, DebugRuntimeHelpers>;
export type HTMLRuntimeHelpers = Exclude<
  keyof HTMLExports,
  DebugRuntimeHelpers
>;
// What only debug output calls, which the optimized runtime leaves unexported, emitted by
// `callDebugRuntime`.
export type DebugRuntimeHelpers = Extract<
  keyof DOMExports | keyof HTMLExports,
  `_debug_${string}`
>;
export type RuntimeHelpers = DOMRuntimeHelpers | HTMLRuntimeHelpers;
type RuntimeArgs = Array<
  Parameters<typeof t.callExpression>[1][number] | Falsy
>;

// Pure despite registering into `_resumed` (`_template`, `_closure_get`): that
// matters only for a value a serialized register id keeps in the module graph.
const patchPureDOMFunctions = new Set<string>([
  "_await_promise",
  "_var_from_global",
  "_fill_global_for",
  "_fill_global",
  "_fill_global_path_for",
  "_fill_global_path",
  "_fill_let",
  "_fill_let_change",
  "_await_content",
  "_if",
  "_if_closure",
  "_show",
  "_try",
  "_dynamic_tag",
  "_dynamic_tag_content",
  "_content",
  "_content_closures",
  "_template",
  "_debug_return_setup",
  "_closure",
  "_closure_get",
  "_or",
  "_for_closure",
  "_for_selector",
  "_for_in",
  "_for_of",
  "_for_of_unkeyed",
  "_for_to",
  "_for_to_unkeyed",
  "_for_until",
  "_for_until_unkeyed",
  "_hoist",
  "_el",
  "_let_change",
  "_const",
  "_load_signal",
  "_load_setup",
  "_load_template",
  "_load_trigger",
  "_load_visible_trigger",
  "_load_event_trigger",
  "_load_idle_trigger",
  "_load_media_trigger",
  "_register",
] satisfies (DOMRuntimeHelpers | DebugRuntimeHelpers)[]);

// A patch build keeps an uncontrolled `<let>`'s signal, as a handler assigning it would.
const pureDOMFunctions = new Set<string>(patchPureDOMFunctions).add(
  "_let" satisfies DOMRuntimeHelpers,
);

export function importRuntime(name: RuntimeHelpers) {
  return importHelper(name);
}

export function callRuntime(name: RuntimeHelpers, ...args: RuntimeArgs) {
  return callHelper(name, args);
}

// Optimized output gets `undefined`, so each caller says what it emits instead.
export function callDebugRuntime(
  name: DebugRuntimeHelpers,
  ...args: RuntimeArgs
) {
  if (!isOptimize()) return callHelper(name, args);
}

export function dynamicImport(
  request: string,
  ...handlers: Array<t.Expression | Falsy>
) {
  const load = t.callExpression(t.import(), [t.stringLiteral(request)]);
  const args = trimFalsyArgs(handlers);
  return args.length
    ? t.callExpression(t.memberExpression(load, t.identifier("then")), args)
    : load;
}

// The compiler-injected `src/dom/*.feat.ts` modules, enabling behavior no referenced import
// keeps alive; each is a runtime entry so a dev optimizer sees it before a template imports it.
export const domRuntimeFeatures = [
  "catch",
  "catch-content",
  "controllable",
  "controllable-input",
  "controllable-open",
  "controllable-select",
  "controllable-textarea",
  "dynamic-tag-script",
  "dynamic-tag-var",
  "lazy",
  "placeholder",
] as const;
// Listed only for an app compiled with `patches`.
export const domPatchRuntimeFeatures = [
  "patches/attr",
  "patches/attr-class-item",
  "patches/attr-style-item",
  "patches/attrs",
  "patches/attr-content",
  "patches/await",
  "patches/await-client-settled",
  "patches/branch",
  "patches/catch",
  "patches/child",
  "patches/control",
  "patches/control-checked",
  "patches/control-checked-value",
  "patches/control-input",
  "patches/control-input-attribute",
  "patches/control-input-dynamic",
  "patches/control-open",
  "patches/control-select",
  "patches/dynamic-tag",
  "patches/effect",
  "patches/form-reset",
  "patches/global-or",
  "patches/marked-write",
  "patches/marked-bind",
  "patches/hoist",
  "patches/html",
  "patches/nonce",
  "patches/render",
  "patches/loop",
  "patches/loop-item",
  "patches/loop-keyed",
  "patches/ready",
  "patches/show",
  "patches/style",
  "patches/style-shell",
  "patches/text",
  "patches/text-content",
  "patches/try",
  "patches/fill",
  "patches/write",
  "patches/bind",
  "patches/var",
  "patches/setup-child",
] as const;
export type DOMRuntimeFeature =
  | (typeof domRuntimeFeatures)[number]
  | (typeof domPatchRuntimeFeatures)[number];

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    /** Client runtime features the template links from analyze. */
    runtimeFeatures?: Set<DOMRuntimeFeature>;
  }
}

// Links a client runtime feature from analyze: the page entry imports it
// when the template's module never loads, and that module imports it too.
export function linkRuntimeFeature(feature: DOMRuntimeFeature) {
  (getProgram().node.extra.runtimeFeatures ??= new Set()).add(feature);
}

const importedFeatures = createOutputSet<DOMRuntimeFeature>();
export function importRuntimeFeature(feature: DOMRuntimeFeature) {
  assertTranslate("importRuntimeFeature", feature);
  if (importedFeatures.add(feature)) {
    const program = getProgram();
    const decl = getRuntimeFeatureImport(feature);
    // Kept with the imports, since one among statements splits the bundler's
    // view of the body; a path insert keeps queued sibling keys in sync.
    const lastImport = program
      .get("body")
      .findLast((stmt) => stmt.isImportDeclaration());
    if (lastImport) lastImport.insertAfter(decl);
    else program.unshiftContainer("body", decl);
  }
}

export function getRuntimeFeatureImport(feature: DOMRuntimeFeature) {
  return t.importDeclaration(
    [],
    t.stringLiteral(getRuntimeFeaturePath(feature)),
  );
}

export function getRuntimeFeaturePath(feature: DOMRuntimeFeature) {
  return `${(getMarkoOpts().optimize ? runtimePaths : debugRuntimePaths).dom}/${feature}.feat`;
}

// Built once, so the import lookup on every helper call hashes no new string.
const runtimePaths = {
  dom: `${runtimeInfo.name}/dom`,
  html: `${runtimeInfo.name}/html`,
  domPatch: `${runtimeInfo.name}/dom/patch`,
  htmlPatch: `${runtimeInfo.name}/html/patch`,
};
const debugRuntimePaths = {
  dom: `${runtimeInfo.name}/debug/dom`,
  html: `${runtimeInfo.name}/debug/html`,
  domPatch: `${runtimeInfo.name}/debug/dom/patch`,
  htmlPatch: `${runtimeInfo.name}/debug/html/patch`,
};

// A patch build's templates take each runtime's patch entry, whose helpers of main's
// names take what a patch adds.
export function getRuntimePath(output: string) {
  return (getMarkoOpts().optimize ? runtimePaths : debugRuntimePaths)[
    output === "html"
      ? isPatch()
        ? "htmlPatch"
        : "html"
      : isPatch()
        ? "domPatch"
        : "dom"
  ];
}

function importHelper(name: RuntimeHelpers | DebugRuntimeHelpers) {
  // The `dom`/`html` import path is only known at translate; emitting it into
  // the cached, output-shared earlier AST leaks one runtime into the other.
  assertTranslate("importRuntime", name);
  return importNamed(getFile(), getRuntimePath(getMarkoOpts().output), name);
}

function callHelper(
  name: RuntimeHelpers | DebugRuntimeHelpers,
  args: RuntimeArgs,
) {
  const callExpression = t.callExpression(
    importHelper(name),
    trimFalsyArgs(args),
  );
  if (
    isOutputDOM() &&
    (isPatch() ? patchPureDOMFunctions : pureDOMFunctions).has(name)
  ) {
    return t.addComment(callExpression, "leading", "@__PURE__");
  }
  return callExpression;
}

function assertTranslate(helper: string, name: string) {
  if (!isTranslate()) {
    throw new Error(
      `\`${helper}(${JSON.stringify(name)})\` may only be called during the translate stage.`,
    );
  }
}

// An argument the helper reads as left off: its literal (`1` for a guard tested
// `=== 0`, else `0`) where another follows, in place of `void 0`; dropped where none does.
export function absentArg(value: 0 | 1) {
  const arg = t.numericLiteral(value);
  absentArgs.add(arg);
  return arg;
}

const absentArgs = new WeakSet<t.Node>();

export function trimFalsyArgs<A extends t.Node>(args: (A | Falsy)[]) {
  const filteredArgs = [];
  for (let i = args.length; i--;) {
    const arg = args[i];
    if (filteredArgs.length) {
      filteredArgs[i] = arg || t.buildUndefinedNode();
    } else if (arg && !absentArgs.has(arg)) {
      filteredArgs[i] = arg;
    }
  }
  return filteredArgs as A[];
}

export function getCompatRuntimeFile() {
  const markoOpts = getMarkoOpts();
  return `marko/${markoOpts.optimize ? "dist" : "src"}/runtime/helpers/tags-compat/${
    isOutputHTML() ? "html" : "dom"
  }${markoOpts.optimize ? "" : "-debug"}.${markoOpts.modules === "esm" ? "mjs" : "js"}`;
}
