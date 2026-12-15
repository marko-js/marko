import { types as t } from "@marko/compiler";
import {
  getFile,
  getProgram,
  importNamed,
  loadFileForImport,
  type TemplateFile,
} from "@marko/compiler/babel-utils";

import { type Binding, bindingUtil, compareReferences } from "./bindings";
import buildStringExpression from "./build-string-expression";
import { createOutputMemo } from "./cyclic-memo";
import { hasClientWork } from "./entry-builder";
import { getKinds, type getValueKind, KIND_TEMPLATE } from "./evaluate";
import { getPatchKey } from "./get-accessor-enums";
import { getParamGroupSources } from "./known-tag";
import { isOptimize, isPatch } from "./marko-config";
import { referencesByFn } from "./module-registrations";
import { forEach, type SortedOpt, toArray } from "./optional";
import { hasCallerGroupsAt, onReasonsSettled } from "./patch/decisions";
import {
  someFnValue,
  patchMayCreate,
  getCreatedSetup,
  getFilledReferences,
  getPatchFill,
  namesBodyOwner,
  patchComposes,
  patchCreates,
  patchCreatesOrComposes,
  getPatchWrite,
  writesSeed,
  runsClosureByWrite,
  runsSubscribersByWrite,
} from "./patch/refresh";
import {
  inStatefulStructure,
  isStatefulStructure,
  patchFillsSection,
} from "./patch/structure";
import {
  shellEffects,
  getClosureContents,
  getClosureRenderGroups,
  isPatchedDynamicTagInput,
  mayHoldScopeBoundFn,
  writesConstantClosure,
} from "./patch/writers";
import {
  getPassedSources,
  getSourcesForReferencedBindings,
  type KnownExprs,
  mapParamReasonToExpr,
} from "./reasons";
import { getCanonicalExpr, type ReferencedExtra } from "./references";
import { linkRuntimeFeature } from "./runtime";
import {
  getScopeAccessor,
  getSectionScopesAccessorLiteral,
} from "./scope-accessor";
import { isSectionRendererElided } from "./section-renderer";
import {
  forEachParamGroup,
  forEachSection,
  forEachSectionReverse,
  getCallerParamGroups,
  getCallerParamGroupsAt,
  isCallerParam,
  isHoistedThrough,
  isOptionalBranch,
  type ParamReasonGroup,
  revisitCallers,
  type Section,
  sectionUtil,
  solveCalls,
  StructureKind,
  type StructureOp,
  type TryBranch,
} from "./sections";
import { getCreatedSetupId, getResumeRegistryId } from "./signals";
import { findSlot, SlotKind } from "./slots";
import { isNamedBy, needsContentBind, someContentRead } from "./solve-reasons";
import { type Sources } from "./sources";
import {
  createAnalysisRecord,
  createOutputRecord,
  createOutputSectionRecord,
} from "./state";
import { getSectionMeta, trimTrailingExits } from "./structure";
import { TagNameType } from "./tag-name-type";
import { isGlobalOnlyRead, getWriteReason } from "./write-guard";

// Patchable shells by id (branch, content, boundary and await bodies, the
// root): what the html output serializes as shells, built when it first asks.
export const getShells = createOutputRecord(() => {
  const shells: Record<string, Section> = {};
  forEachSectionReverse((section) => {
    if (!section.parent) {
      // Under the template id for a dynamic tag entry, with its markup even
      // where the page bundles the template, which only an importer knows.
      shells[getFile().metadata.marko.id] = section;
    } else if (
      !isOptionalBranch(section) &&
      (section.boundaryContent
        ? patchCreates(section)
        : section.branch
          ? // A created scope builds its `<await>` and `<try>` bodies from their shells,
            // never inside stateful structure.
            !isStatefulStructure(section) &&
            !inStatefulStructure(section.parent!)
          : shipsContentShell(section))
    ) {
      shells[getResumeRegistryId(section, "content")] = section;
    }
  });
  forEachSection((section) => {
    // A flush may create a branch-path body outside stateful structure.
    if (isOptionalBranch(section) && patchFillsSection(section)) {
      shells[getResumeRegistryId(section, "shell")] = section;
    }
  });
  return shells;
});

// At analyze exit, what a page links for the module's patches: the fills a
// caller's params decide (read in its compile) and the module's registrations.
export function linkPatchFills() {
  recordPassedFilledFns();
  forEachSection((section) => {
    if (section.params && section.derives) {
      const receivesFn = isPassedFilledFn(section);
      if (receivesFn) linkRuntimeFeature("patches/marked-bind");
      if (receivesFn || passesBoundValueToContent(section.derives.tag)) {
        linkRuntimeFeature("patches/content-owner");
      }
    }
    forEach(section.bindings, recordPatchEntries);
    // A created scope's write of an enclosing constant links its own patcher, unless only a changed
    // `$global` key reads it, which lands where a seed of one does (`recordPatchEntries`).
    forEach(section.referencedClosures, (closure) => {
      if (
        writesConstantClosure(section, closure) &&
        !isGlobalOnlyRead(closure.section, getWriteReason(closure))
      ) {
        linkRuntimeFeature("patches/write");
      }
    });
    // A patch sends content without a client renderer as a bind reference
    // built from its shell when a retained input can receive it.
    if (
      section.landsRetained &&
      !section.rendererReason &&
      someContentRead(section, needsContentBind)
    ) {
      linkRuntimeFeature("patches/bind");
    }
    forEach(section.bindings, recordClientBranchContents);
    recordIntersectionRenders(section);
    forEach(section.bindings, recordClosureRenders);
    if (shellNamesScopes(section)) linkRuntimeFeature("patches/hoist");
  });
}

// Once param entries are recorded (`linkPatchFills`), each call links the
// patchers its known child's params need; its callers link what it forwards.
export function linkKnownTagPatchEntries() {
  solveCalls(linkSectionEntries, forEachSection);
  // A patched entry is a page (a build contract: debug builds refuse an embedded
  // render's patch), and no call links its own input.
  const { page, section } = getProgram().node.extra;
  const root = section!.paramEntries;
  if (page && root) {
    for (const fill of root.fills) {
      if (fill.client === true) {
        linkRuntimeFeature("patches/render");
      }
    }
    if (root.written) linkRuntimeFeature("patches/write");
    if (root.marked) linkRuntimeFeature("patches/marked-write");
  }
}

function linkSectionEntries(section: Section) {
  if (!section.knownTags || !patchFillsSection(section)) return;
  for (const tagExtra of section.knownTags) {
    const child = tagExtra.childSection.paramEntries;
    if (!child) continue;
    const groups = getParamGroupSources(tagExtra);
    if (!groups) continue;
    for (const fill of child.fills) {
      linkParamFill(tagExtra.knownExprs!, fill);
    }
    for (const { params, sources, exprs } of groups) {
      const written = bindingUtil.intersects(params, child.written);
      const marked = bindingUtil.intersects(params, child.marked);
      const bound = bindingUtil.intersects(params, child.bound);
      if (!(written || marked || bound)) continue;
      const forwarded = getCallerParamGroups(sources?.param);
      for (const [caller, group] of forwarded) {
        if (written) rollUp(caller, "written", group);
        if (marked) rollUp(caller, "marked", group);
        if (bound) rollUp(caller, "bound", group);
      }
      const binds =
        (bound || marked) &&
        (mayHoldScopeBoundFn(exprs) || passesBoundContent(tagExtra, params));
      if (bound && binds) linkRuntimeFeature("patches/bind");
      // A value the call passes of its own, no param of its own in it.
      if ((written || marked) && !forwarded.length) {
        linkRuntimeFeature(marked ? "patches/marked-write" : "patches/write");
      }
      // A bound value a marked slot takes keeps its identity record.
      if (marked && binds) linkRuntimeFeature("patches/marked-bind");
    }
  }
}

const kNamesTemplate = Symbol("dynamic tag names a template");
const kPassesFilledFn = Symbol("dynamic tag passes a filled function");
declare module "@marko/compiler/dist/types" {
  export interface NodeExtra {
    [kNamesTemplate]?: true;
    [kPassesFilledFn]?: true;
  }
}

// A dynamic tag's name, as the template shows it, may be an imported template, whose input
// holds what the tag passes: asked while the name's path is at hand, kept for `linkPatchFills`.
export function recordTagNameKind(
  tagExtra: t.NodeExtra,
  name: ReturnType<typeof getValueKind>,
) {
  if (getKinds(name) & KIND_TEMPLATE) tagExtra[kNamesTemplate] = true;
}

// Marks each dynamic tag whose input a patch sends and that holds a function with filled
// references, and links the record where its name shows a template.
function recordPassedFilledFns() {
  for (const fn of referencesByFn.keys()) {
    const tag = getCanonicalExpr(fn.exprRoot);
    if (isPatchedDynamicTagInput(tag) && getFilledReferences(fn)) {
      tag[kPassesFilledFn] = true;
      if (tag[kNamesTemplate]) linkRuntimeFeature("patches/marked-bind");
    }
  }
}

// A dynamic tag naming the content, here or past a call in a child it is handed to, passes its
// params such a function: the tag cannot follow what it renders, so the content links the record.
function isPassedFilledFn(content: Section) {
  return someContentRead(content, passesFilledFn);
}

function passesFilledFn(read: ReferencedExtra, reader: Binding) {
  return !!read[kPassesFilledFn] && isNamedBy(read, reader);
}

// A caller can pass a function or a second body alongside the content that
// receives it. The receiving body alone needs no link to its owner.
function passesBoundValueToContent(tag: t.MarkoTagExtra) {
  return (
    tag.childSection &&
    getParamGroupSources(tag)?.some(
      ({ sources, params, exprs }) =>
        sources &&
        passesBoundContent(tag, params) &&
        (mayHoldScopeBoundFn(exprs) ||
          someFnValue(
            exprs,
            (expr) => expr !== tag && getContentReaches().has(expr),
          )),
    )
  );
}

// A patch's fills into the binding's scope: one a caller's param decides waits
// there for the caller; the rest link page-level, as the module may not load.
function recordPatchEntries(binding: Binding) {
  const write = writesSeed(binding) || getPatchWrite(binding);
  const { fill } = getPatchFill(binding);
  if (!write && !fill) return;
  // A fill carries what its `<let>`'s initial value read: a caller passing content or a
  // function there links the bind it ships as.
  if (fill) {
    for (const [section, params] of getCallerParamGroups(
      binding.initialValueSources?.param,
    )) {
      const entries = getParamEntries(section);
      entries.bound = bindingUtil.union(entries.bound, params);
    }
  }
  // A live write marks its change; a created scope's seed only sets it. One only a changed `$global`
  // key reads lands only in unpatched structure a patch creates, whose registered content links it.
  const marked = getPatchWrite(binding);
  const seeded =
    !marked &&
    write &&
    !isGlobalOnlyRead(binding.section, getWriteReason(binding));
  const groups = getCallerParamGroups(binding.sources?.param);
  for (const [section, params] of groups) {
    const entries = getParamEntries(section);
    if (marked) {
      entries.marked = bindingUtil.union(entries.marked, params);
    } else if (seeded) {
      entries.written = bindingUtil.union(entries.written, params);
    }
  }
  // A `<let>`'s sources are its own state, so no caller decides its fill; a controlled
  // one's handler may ship as a write (a bind links its own).
  if (fill) {
    linkRuntimeFeature("patches/fill");
    if (findSlot(binding, SlotKind.ChangeHandler)) {
      linkRuntimeFeature("patches/write");
    }
  } else if (!groups.length && (marked || seeded)) {
    linkRuntimeFeature(marked ? "patches/marked-write" : "patches/write");
  }
}

declare module "@marko/compiler/dist/types" {
  export interface NodeExtra {
    /** For a dynamic tag, the content whose closures a patch writes that it renders as a
     * client branch where its renderer is a template (its body, or a value its input lands). */
    clientBranchContents?: SortedOpt<Section>;
  }
}

function recordClientBranchContents(binding: Binding) {
  if (!getPatchWrite(binding)) return;
  const contents = getClosureContents(binding.canonical);
  if (!contents) return;
  // Only a tag of this template: another's analysis is cached, and names its own contents.
  const add = (tagExtra: t.NodeExtra, content: Section) => {
    if (tagExtra.nodeBinding?.section.program === binding.section.program) {
      tagExtra.clientBranchContents = sectionUtil.add(
        tagExtra.clientBranchContents,
        content,
      );
    }
  };
  forEach(contents, (content) => {
    const { branchExpr, derives } = content;
    if (branchExpr?.tagNameType === TagNameType.DynamicTag) {
      add(branchExpr, content);
    }
    if (derives) {
      // A tag that only names the content fills its holes itself: no client branch.
      someContentRead(content, (read, reader) => {
        if (read.retained && !isNamedBy(read, reader)) add(read, content);
        return false;
      });
    }
  });
}

// A mixed intersection's render a caller's groups decide ships where its group mixes, which
// a call's client state does: it links there, as a fill's client group does.
function recordIntersectionRenders(section: Section) {
  for (const [intersection, setup] of getCreatedSetup(section)) {
    const sources =
      Array.isArray(intersection) &&
      getSourcesForReferencedBindings(intersection);
    if (setup.setup !== "mixed" || !hasCallerGroupsAt(sources, section)) {
      continue;
    }
    for (const [paramSection, client] of getCallerParamGroupsAt(
      sources.param,
      section,
    )) {
      addParamFill(paramSection, {
        params: undefined,
        client,
      });
    }
  }
}

// A closure a write re-runs renders under the written value's group and its
// param-selected structure's; a caller's link it where sent, as a fill's do.
function recordClosureRenders(binding: Binding) {
  forEach(binding.closureSections, (closureSection) => {
    if (
      !runsClosureByWrite(binding, closureSection) &&
      !runsSubscribersByWrite(binding, closureSection)
    ) {
      return;
    }
    const { own, structure } = getClosureRenderGroups(binding, closureSection);
    // No caller decides it: the page links what it fills.
    if (!own.length) linkRuntimeFeature("patches/render");
    for (const [section, params] of own) {
      addParamFill(section, {
        params,
        client:
          structure.reduce<Sources["param"]>(
            (all, [other, group]) =>
              other === section ? bindingUtil.union(all, group) : all,
            undefined,
          ) || true,
      });
    }
  });
}

// Whether the call passes its child content (a body's or an attribute tag's) that
// reaches one of `params`: a patch sends written content as a bind, as it registers.
function passesBoundContent(
  tagExtra: t.MarkoTagExtra,
  params: Sources["param"],
) {
  return !!getContentReaches()
    .get(tagExtra)
    ?.some((binding) => bindingUtil.has(params, binding));
}

// Each call's child bindings its content reaches, along each content's property path.
const getContentReaches = createAnalysisRecord(() => {
  const reaches = new Map<t.NodeExtra, Binding[]>();
  forEachSection(({ derives }) => {
    if (!derives) return;
    const path = toArray(derives.properties, identity);
    let reached = reaches.get(derives.tag);
    if (!reached) reaches.set(derives.tag, (reached = []));
    forEach(derives.binding, (binding) => {
      for (
        let cur: Binding | undefined = binding, i = 0;
        cur;
        cur = cur.propertyAliases?.get(path[i++])
      ) {
        reached.push(cur);
      }
    });
  });
  return reaches;
});

function identity<T>(value: T) {
  return value;
}

// The call sends the fill where it passes the server's value for the fill's
// params and the client's for a param its guard checks, as the server's masks do.
function linkParamFill(knownExprs: KnownExprs, fill: ParamFill) {
  const own = getPassedSources(mapParamReasonToExpr(knownExprs, fill.params));
  // Its own group the call's client state sets: `_filled_guard` is 0, so it
  // never ships.
  if (own?.state) return;
  const client =
    fill.client === true ||
    getPassedSources(mapParamReasonToExpr(knownExprs, fill.client));
  const clientParams =
    client === true ||
    !!client?.state ||
    bindingUtil.filter(client?.param, isCallerParam);
  if (!clientParams) return;

  const ownGroups = getCallerParamGroups(own?.param);
  if (ownGroups.length) {
    for (const [caller, params] of ownGroups) {
      addParamFill(caller, { params, client: clientParams });
    }
  } else if (clientParams === true) {
    linkRuntimeFeature("patches/render");
  } else {
    // A constant or $global has no params of its own. Only the client groups roll up.
    forEachParamGroup(clientParams, addClientFill);
  }
}

function addClientFill(caller: Section, client: ParamReasonGroup) {
  addParamFill(caller, { params: undefined, client });
}

function rollUp(
  section: Section,
  key: "written" | "marked" | "bound",
  params: ParamReasonGroup,
) {
  const entries = getParamEntries(section);
  if (bindingUtil.isSuperset(entries[key], params)) return;
  entries[key] = bindingUtil.union(entries[key], params);
  revisitCallers(section);
}

// What a patch fills into a section's scopes by its params, here or in a child
// they are passed to (`linkKnownTagPatchEntries`).
export interface ParamEntries {
  fills: ParamFill[];
  written: SortedOpt<Binding>;
  marked: SortedOpt<Binding>;
  /** Params a fill carries the value of, as a bind where it is content or a function. */
  bound: SortedOpt<Binding>;
}

// A render a patch names (`patches/render`) by its params (`params` unset: filled
// whatever they are), where `client`'s group may be the client's.
interface ParamFill {
  params: ParamReasonGroup | undefined;
  client: ParamReasonGroup | true;
}

// On the section itself, which a caller's analysis reaches as the child's does.
function getParamEntries(section: Section) {
  return (section.paramEntries ??= {
    fills: [],
    written: undefined,
    marked: undefined,
    bound: undefined,
  });
}

// Each fill once.
function addParamFill(section: Section, fill: ParamFill) {
  const { fills } = getParamEntries(section);
  for (const { params, client } of fills) {
    if (
      !compareReferences(params, fill.params) &&
      (client === true || fill.client === true
        ? client === fill.client
        : !compareReferences(client, fill.client))
    )
      return;
  }
  fills.push(fill);
  revisitCallers(section);
}

// A dynamic tag whose templates the page registers: the client code that
// renders it names every template it may resolve to.
export function namesRegisteredTemplates(
  section: Section,
  tagExtra: t.MarkoTagExtra,
) {
  return (
    !!tagExtra.tagNameTemplates?.length &&
    includesClientWork(getFile()) &&
    tagExtra.tagNameTemplates.every(hasRootMarkup) &&
    (registersOnClient(section) ||
      tagExtra.tagNameTemplates.every(isRegisteredImport))
  );
}

// It or a template it imports has client work (`hasClientWork`), asked in translate
// once every template of an import cycle has analyzed.
const includesClientWork = createOutputMemo(
  (file: t.BabelFile | TemplateFile): boolean =>
    hasClientWork(file.ast.program.extra!) || importsClientWork(file),
  false,
);

function importsClientWork(file: t.BabelFile | TemplateFile) {
  if (file.metadata.marko.analyzedTags)
    for (const tag of file.metadata.marko.analyzedTags) {
      if (includesClientWork(loadFileForImport(file, tag)!)) return true;
    }
  return false;
}

// A template whose client template is its root shell's markup.
function hasRootMarkup(template: t.ProgramExtra) {
  return !includesLazyMarkup(template.section!);
}

// A template this one's module registers (`register-default`) where it loads.
function isRegisteredImport(template: t.ProgramExtra) {
  return getRegisteredImports().has(template);
}

const getRegisteredImports = createOutputRecord(() => {
  const file = getFile();
  const templates = new Set<t.ProgramExtra>();
  for (const child of file.ast.program.body) {
    const local =
      child.type === "ImportDeclaration" &&
      child.specifiers.find(isDefaultSpecifier)?.local.name;
    if (local && child.extra?.registeredImports?.has(local)) {
      const extra = loadFileForImport(file, child.source.value)?.ast.program
        .extra;
      if (extra) templates.add(extra);
    }
  }
  return templates;
});

function isDefaultSpecifier(
  specifier: t.ImportDeclaration["specifiers"][number],
) {
  return specifier.type === "ImportDefaultSpecifier";
}

// Content the module registers: by its own reason, unless only a changed `$global` key reads it
// (by reference), or as content its parent's registered renderer creates.
function registersOnClient(section: Section): boolean {
  return (
    !!section.parent &&
    !section.branch &&
    !isSectionRendererElided(section) &&
    ((!!section.rendererReason &&
      !isGlobalOnlyRead(section, section.rendererReason)) ||
      registersOnClient(section.parent))
  );
}

// Markup a shell composes from a lazily loaded child, through any template or
// `<define>` body it renders: the client's renderer leaves it out.
const includesLazyMarkup = createOutputMemo(
  (section: Section): boolean => section.structure!.some(composesLazyMarkup),
  false,
);

function composesLazyMarkup(op: StructureOp) {
  return (
    typeof op === "object" &&
    op.kind === StructureKind.Child &&
    (!!op.load ||
      (!!op.renderer &&
        includesLazyMarkup(
          op.renderer.kind === StructureKind.SectionRef
            ? op.renderer.section
            : op.renderer.program.section!,
        )))
  );
}

// Content a patch builds from its shell for a hoist to read through: its walks end with
// the set its scopes join (`=accessor`, as `_content` takes it), which `patches/hoist` reads.
function shellNamesScopes(section: Section) {
  return isHoistedThrough(section) && shipsContentShell(section);
}

// Content a patch may create ships a shell unless in stateful structure; boundary
// content's slot resolves by its registered id.
export function shipsContentShell(section: Section) {
  return (
    isPatch() &&
    !!section.parent &&
    !section.branch &&
    !section.boundaryContent &&
    !section.dropped &&
    patchMayCreate(section) &&
    !inStatefulStructure(section)
  );
}

// A `<try>`'s `@catch` content id, where it has one: an empty `@catch` has its own.
export function getTryCatchId(body: Section) {
  const { tag, catch: catchSection } = body.branch as TryBranch;
  if (catchSection) return getResumeRegistryId(catchSection, "content");
  if (catchSection === null) {
    return getResumeRegistryId(body.parent!, tag.nodeBinding, "catch");
  }
}

// A `<try>`'s `@placeholder` content id: an empty one shows nothing, so it has none.
export function getTryPlaceholderId(body: Section) {
  const { placeholder } = body.branch as TryBranch;
  return placeholder && getResumeRegistryId(placeholder, "content");
}

// The shell a patch creates a body from, as a writer's argument.
export function getShellIdArg(section: Section) {
  return t.stringLiteral(getShippedShellId(section, "shell")!);
}

// The section's register id of `type`, where its shell ships under it.
function getShippedShellId(section: Section, type: "content" | "shell") {
  const id = getResumeRegistryId(section, type);
  if (getShells()[id] === section) return id;
}

// The shell `id setupIds;walks[=accessor];template` (`,` when walk-less; no markup where the
// client registers it), or `[setup, walks;template, mark]` where `_shells` joins its setup.
export function buildShell(
  id: string,
  section: Section,
  setup?: string | t.Expression,
) {
  // `^` marks content with a `<return>` for a debug build's tag variable check.
  const mark = section.returnValueExpr && !isOptimize() ? "^" : "";
  if (typeof setup === "object") {
    // `_shells` joins its marker and leads it with the id it registers under.
    const shell = [setup];
    const rest = buildShellMarkup(section, []);
    if (rest || mark) shell.push(rest || t.stringLiteral(""));
    if (mark) shell.push(t.stringLiteral(mark));
    return t.arrayExpression(shell);
  }
  return buildShellMarkup(section, setup ? [mark + id, setup] : [mark + id])!;
}

function buildShellMarkup(section: Section, parts: (string | t.Expression)[]) {
  // Content the page's bundle registers wherever this template renders ships its setup
  // ids, no markup: a page with it links the module, which registers it.
  if (
    includesClientWork(getFile()) &&
    registersOnClient(section) &&
    !includesLazyMarkup(section)
  ) {
    return buildStringExpression(parts);
  }
  const { writes, walks } = getSectionMeta(section);
  const walkExpr = trimTrailingExits(walks);
  const walkless =
    !walkExpr || (walkExpr.type === "StringLiteral" && !walkExpr.value);
  const scopesAccessor =
    shellNamesScopes(section) && getSectionScopesAccessorLiteral(section);
  if (walkless && !scopesAccessor) {
    parts.push(",");
  } else {
    parts.push(";");
    if (!walkless) parts.push(walkExpr!);
    if (scopesAccessor) parts.push("=", scopesAccessor);
    parts.push(";");
  }
  if (writes) parts.push(writes);
  return buildStringExpression(parts);
}

// Content a created scope always has, built from a shell (`key=shell…`).
type SetupEntry = [key: string, shell: string, ...ids: string[]];
type ShellSetup = [setup: (string | SetupEntry)[], scripts: string[]];
// Setup ids that compose an imported template's (its `$setup`, by name).
interface ComposedSetup {
  own: ShellSetup;
  composed: [hop: string, setup: ShellSetup | string][];
}

// What client setup does to an element, which a scope a patch creates or composes does
// from its shell's setup entry, applied by the entry's feature.
const elementSetupFeatures = {
  Nonce: "patches/nonce",
  StyleShell: "patches/style-shell",
} as const;

// The section's elements each entry sets up, by key and accessor (`key=accessor…`),
// which the html output records as it writes them.
const getElementSetup = createOutputSectionRecord<Record<string, string[]>>(
  () => ({}),
);

export function linkElementSetup(
  section: Section,
  entry: keyof typeof elementSetupFeatures,
) {
  if (isPatch()) {
    onReasonsSettled(() => {
      if (patchCreatesOrComposes(section)) {
        linkRuntimeFeature(elementSetupFeatures[entry]);
      }
    });
  }
}

export function addElementSetup(
  section: Section,
  entry: keyof typeof elementSetupFeatures,
  binding: Binding,
) {
  if (isPatch() && patchCreatesOrComposes(section)) {
    (getElementSetup(section)[getPatchKey()[entry]] ||= []).push(
      getScopeAccessor(binding),
    );
  }
}

// A created scope's setup ids: those of each scope its markup composes, each
// addressed by its hop (`accessor>`, after a `>` per owner up), lead its own.
export const getShellSetup = createOutputSectionRecord<
  ShellSetup | ComposedSetup
>((section) => {
  const composed: ComposedSetup["composed"] = [];
  for (const op of section.structure!) {
    if (
      typeof op === "object" &&
      op.kind === StructureKind.Child &&
      op.renderer
    ) {
      const { renderer } = op;
      let hop = getScopeAccessor(op.binding) + ">";
      if (renderer.kind === StructureKind.SectionRef) {
        const body = renderer.section;
        // Only a body reading its owner climbs to it; else the call site owns
        // it, as its patch link names.
        if (body.readsOwner) {
          hop = ">".repeat(section.depth - body.parent!.depth) + hop;
        }
        const setup = patchComposes(body) && getShellSetup(body);
        // A body reading its owner gets it from its hop: an id-less one
        // where the shell names none of its ids.
        if (
          namesBodyOwner(section, body) &&
          !(Array.isArray(setup) && hasIds(setup))
        ) {
          composed.push([hop, [[""], []]]);
        }
        if (Array.isArray(setup)) {
          if (hasIds(setup)) composed.push([hop, setup]);
        } else if (setup) {
          // A body composing an import adds what it composes and its own ids
          // behind its hop.
          for (const [bodyHop, bodySetup] of setup.composed) {
            composed.push([hop + bodyHop, bodySetup]);
          }
          if (hasIds(setup.own)) composed.push([hop, setup.own]);
        }
      } else {
        const name = renderer.program.exportNames!.setup;
        // A template rendering itself composes its own export, as `resolveRef` reads it.
        composed.push([
          hop,
          renderer.program.section === getProgram().node.extra.section
            ? name
            : importNamed(
                getFile(),
                renderer.path,
                name,
                `${renderer.hint}_setup`,
              ).name,
        ]);
      }
    }
  }
  const own: ShellSetup = [
    getShellSetupIds(section),
    shellEffects.get(section),
  ];
  const setup: ShellSetup = [[], []];
  for (const [hop, ids] of composed) {
    if (!Array.isArray(ids)) return { own, composed };
    for (const id of ids[0]) setup[0].push(addHop(hop, id));
    for (const id of ids[1]) setup[1].push(hop + id);
  }
  for (const id of own[0]) setup[0].push(id);
  for (const id of own[1]) setup[1].push(id);
  return setup;
});

function addHop(hop: string, id: string | SetupEntry): string | SetupEntry {
  if (typeof id === "string") return hop + id;
  const entry = id.slice() as SetupEntry;
  entry[0] = hop + entry[0];
  return entry;
}

// The setup as the html module holds it, which `_shells` joins at load:
// `[setup, scripts?, ...composed]`, each composed scope's `[hop, setup]`.
export function buildShellSetup(
  setup: ShellSetup | ComposedSetup | string,
): t.Expression {
  if (typeof setup === "string") return t.identifier(setup);
  if (Array.isArray(setup)) {
    return t.valueToNode(setup[1].length ? setup : [setup[0]]);
  }
  return t.arrayExpression([
    t.valueToNode(setup.own[0]),
    t.valueToNode(setup.own[1]),
    ...setup.composed.map(buildComposedSetup),
  ]);
}

function buildComposedSetup([hop, ids]: ComposedSetup["composed"][number]) {
  return t.arrayExpression([t.stringLiteral(hop), buildShellSetup(ids)]);
}

// The shell's setup marker (` setup…!scripts…`) where it builds from no shell and composes
// no import; else the setup `_shells` joins, a root's being its `$setup` export.
export function buildShellMarker(section: Section) {
  const setup = getShellSetup(section);
  if (!Array.isArray(setup) || !setup[0].every(isSetupId)) {
    return section.parent
      ? buildShellSetup(setup)
      : t.identifier(getProgram().node.extra.exportNames!.setup);
  }
  const [renders, scripts] = setup;
  if (hasIds(setup)) {
    return (
      " " + renders.join(" ") + (scripts.length ? "!" + scripts.join(" ") : "")
    );
  }
}

function isSetupId(id: string | SetupEntry) {
  return typeof id === "string";
}

function hasIds(setup: ShellSetup) {
  return !!(setup[0].length || setup[1].length);
}

// The setup every created scope of the section runs, led by the content it always
// builds from shells, each `<await>`'s body and `<try>` (`key=id…`), as their setup does.
function getShellSetupIds(section: Section) {
  const ids: ShellSetup[0] = [];
  for (const body of section.children) {
    const { branch } = body;
    const shellId =
      (branch?.kind === "await" || branch?.kind === "try") &&
      getShippedShellId(body, "content");
    if (shellId) {
      const accessor = getScopeAccessor(branch!.tag.nodeBinding);
      if (branch!.kind === "await") {
        ids.push([getPatchKey().AwaitBody + accessor, shellId]);
      } else {
        const catchId = getTryCatchId(body);
        const placeholderId = getTryPlaceholderId(body);
        const entry: SetupEntry = [getPatchKey().TryBody + accessor, shellId];
        // Absent ids drop at the end; a `@placeholder` keeps an absent `@catch`'s place.
        if (catchId || placeholderId) entry.push(catchId || "");
        if (placeholderId) entry.push(placeholderId);
        ids.push(entry);
      }
    }
  }
  for (const [ref, setup] of getCreatedSetup(section)) {
    if (setup.setup === "always") {
      ids.push(getCreatedSetupId(section, ref));
    }
  }
  const elements = getElementSetup(section);
  for (const key in elements) ids.push(key + "=" + elements[key].join("="));
  return ids;
}
