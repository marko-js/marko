// Analyze-side structure facts for patches, in template terms; group guards
// and wire channels belong to ./decisions, ./refresh, ./writers.
import { types as t } from "@marko/compiler";

import { type Binding, BindingType, bindingUtil } from "../bindings";
import { createPassMemo } from "../cyclic-memo";
import { type KnownTagExtra, someCallPasses } from "../known-tag";
import { isPatch } from "../marko-config";
import {
  every,
  first,
  type Opt,
  reduce,
  some,
  type SortedOpt,
} from "../optional";
import {
  addCallerParams,
  getCallSiteSources,
  getSourcesForDerived,
  getSourcesForExpr,
  isGuardedReason,
  type KnownExprs,
} from "../reasons";
import { type ReferencedExtra } from "../references";
import {
  forEachParamGroup,
  getCallerParamGroups,
  getEnclosing,
  getRendererReason,
  isContentRender,
  isOnlyCalled,
  isOptionalBranch,
  type ParamReasonGroup,
  type Section,
} from "../sections";
import {
  forEachStep,
  getContentSites,
  getWalkKey,
  isLeftOut,
  isRenderedContent,
  someContentRead,
  someReachedRead,
  type Step,
} from "../solve-reasons";
import {
  hasParamOrGlobalSource,
  mergeSources,
  type Sources,
  sourcesUtil,
} from "../sources";
import { hasClientState, hasPatchKeyedNodes } from "./decisions";

// Every render of the section is patch-written: on the branch path, outside
// stateful structure.
export function patchFillsSection(section: Section) {
  return (
    isPatch() &&
    getEnclosing(section).branchPath &&
    !inStatefulStructure(section)
  );
}

// Some render of the section may be patch-written: no branch on its chain is
// stateful, but content, which another consumer may render patched.
export const patchMayFillSection = createPassMemo(
  (section: Section): boolean =>
    (!section.parent || patchMayFillSection(section.parent)) &&
    (!isStatefulStructure(section) || !!section.derives),
  false,
);

// Inside stateful structure (inclusive). The parent is asked first, so only the
// section's own answer can loop back to it, where it reads as not stateful.
export const inStatefulStructure = createPassMemo(
  (section: Section): boolean =>
    (!!section.parent && inStatefulStructure(section.parent)) ||
    isStatefulStructure(section),
  false,
);

// Some render of the section is the client's: stateful structure holds it, or a
// consumer renders it (or a body holding it) with client state.
export const mayRenderOnClient = createPassMemo(
  (section: Section): boolean =>
    (!!section.parent && mayRenderOnClient(section.parent)) ||
    inStatefulStructure(section) ||
    !!getStatefulConsumers(section),
  false,
);

// Content read inside stateful structure renders there; a tag rendering it
// with client state renders it on the client wherever it sits.
export function isStatefulRead(read: ReferencedExtra) {
  return (
    (isContentRender(read) || !!read.derives) &&
    (inStatefulStructure(read.section) ||
      // State the client never changes renders as the server does.
      ((!!read.rendersContent || derivesRenderedContent(read)) &&
        !!getSourcesForExpr(read)?.state))
  );
}

// A read handing the value on to a render of it as content: a call passing it to
// a child, or a `<const>`.
export function derivesRenderedContent(read: ReferencedExtra) {
  return some(read.derives, isRenderedContent);
}

// A read rendering the content where a patch may too: outside stateful structure.
function isPatchedContentSite(read: ReferencedExtra) {
  return isContentRender(read) && !isStatefulRead(read);
}

// Which consumers render a tag body with client state (as its prop renders in the child):
// some, or every one where no patched read or call outside stateful structure is left.
export const getStatefulConsumers = createPassMemo(
  (section: Section): "some" | "every" | undefined => {
    const { derives } = section;
    if (!derives || !someReaches(derives, reachesStatefulRead)) return;
    return some(section.renderedBy, isPatchedCall) ||
      some(derives.binding, reachesPatchedContentSite, derives.properties)
      ? "some"
      : "every";
  },
  undefined,
);

// Whether content passed at a binding and path reaches a stateful read: one answer for
// every content section passed there.
const reachesStatefulRead = createPassMemo(
  ([binding, path]: [Binding, Opt<string> | true]) =>
    someReachedRead(binding, path, isStatefulRead),
  false,
);

function reachesPatchedContentSite(part: Binding, properties: Opt<string>) {
  return getContentSiteParams(getWalkKey(part, properties)).patchedContentSites;
}

// Content no patch creates: at every content site rendering it, a `<let>` passed through each
// call selects that content site, so the client renders it there (stateful structure).
function isStatefulAtEveryContentSite(section: Section) {
  const { derives } = section;
  return (
    !!derives &&
    isPatch() &&
    !some(section.renderedBy, isPatchedCall) &&
    some(derives.binding, reachesPatchedContentSite, derives.properties) &&
    (derives.exprs
      ? every(derives.binding, isLetPassedAtEveryContentSite, derives)
      : !some(derives.binding, hasContentSiteParams, derives.properties))
  );
}

function hasContentSiteParams(part: Binding, properties: Opt<string>) {
  return !!getContentSiteParams(getWalkKey(part, properties)).paramSets;
}

// The content's call passes a `<let>` selecting every content site of the part.
function isLetPassedAtEveryContentSite(
  part: Binding,
  derives: NonNullable<Section["derives"]>,
) {
  const { paramSets } = getContentSiteParams(
    getWalkKey(part, derives.properties),
  );
  return every(paramSets, isLetPassed, derives);
}

function isLetPassed(
  params: Sources,
  derives: NonNullable<Section["derives"]>,
) {
  return !getPassedParams(params, derives.tag.childSection!, derives.exprs!);
}

interface ContentSiteParams {
  /** Whether the content reaches a content site a patch may render. */
  patchedContentSites: boolean;
  /** Per such content site, the params any of which a `<let>` selects it by, in the
   * template's terms (`UNSELECTED` where none can); none where a `<let>` selects every one. */
  paramSets: SortedOpt<Sources>;
}

interface ContentSiteParamsWalk extends ContentSiteParams {
  /** The read whose value the walk follows into a call's params. */
  read: ReferencedExtra | undefined;
}

// A content site no param selects: only a branch around a call passing it on can.
const UNSELECTED: Sources = {
  state: undefined,
  param: undefined,
  global: undefined,
  always: undefined,
};

const NO_CONTENT_SITES: ContentSiteParams = {
  patchedContentSites: false,
  paramSets: undefined,
};

// The cycle answer: a binding and path asked again past a call is a body passing the content
// to itself, whose inner content site the client renders only where that call is selected.
const CYCLE_CONTENT_SITES: ContentSiteParams = {
  patchedContentSites: false,
  paramSets: undefined,
};

// The content sites of content passed at a binding and path, and the params selecting each:
// one answer per binding and path, mapped through calls as `bindingReaders` is.
const getContentSiteParams = createPassMemo(
  ([binding, path]: [Binding, Opt<string> | true]): ContentSiteParams => {
    if (isLeftOut(binding, path)) return NO_CONTENT_SITES;
    const walk: ContentSiteParamsWalk = {
      patchedContentSites: false,
      paramSets: undefined,
      read: undefined,
    };
    forEachStep(binding, path, CONTENT_SITES_STEP, walk);
    return walk;
  },
  CYCLE_CONTENT_SITES,
);

const CONTENT_SITES_STEP: Step<ContentSiteParamsWalk> = {
  land(walk, read) {
    walk.read = read;
    if (isPatchedContentSite(read)) {
      walk.patchedContentSites = true;
      walk.paramSets = sourcesUtil.union(
        walk.paramSets,
        getSelectingParamsAround(read.section),
      );
    }
    return CONTENT_SITES_STEP;
  },
  // Past a call, a `<let>` it passes selects the content site; else the params it passes carry
  // it on, or a branch around the call selects it (none needed in stateful structure).
  reach(walk, binding, path, exprs) {
    const reached = getContentSiteParams(getWalkKey(binding, path));
    walk.patchedContentSites ||= reached.patchedContentSites;
    if (!exprs) {
      walk.paramSets = sourcesUtil.union(walk.paramSets, reached.paramSets);
      return;
    }
    if (reached === CYCLE_CONTENT_SITES) {
      walk.paramSets = sourcesUtil.union(
        walk.paramSets,
        getSelectingParamsAround(walk.read!.section),
      );
    }
    reduce(reached.paramSets, addPassedParams, walk, binding);
  },
};

// Adds a content site's params as the walk's call passes them to the callee's param, with
// each branch around the call.
function addPassedParams(
  walk: ContentSiteParamsWalk,
  params: Sources,
  param: Binding,
) {
  const read = walk.read!;
  const passed = getPassedParams(params, param.section, read.callSiteExprs!);
  if (passed) {
    walk.paramSets = reduce(
      getSelectingParamsAround(read.section),
      addEither,
      walk.paramSets,
      passed,
    );
  }
  return walk;
}

// A content site's params as a call passes them: none where the call passes a `<let>` to one
// (as its group's mask does), else the caller's params it passes to them.
function getPassedParams(
  params: Sources,
  callee: Section,
  exprs: KnownExprs,
): Sources | undefined {
  const passed = getCallSiteSources(
    exprs,
    bindingUtil.filter(params.param, isParamOf, callee),
  );
  return passed?.state ? undefined : passed?.param ? passed : UNSELECTED;
}

function isParamOf(param: Binding, section: Section) {
  return param.section === section;
}

// The params selecting every render of the section as stateful structure: per content site,
// its branch's and those around it, every call's for a `<define>` body; a repeat adds none.
const getSelectingParamsAround = createPassMemo(
  (section: Section): SortedOpt<Sources> => {
    if (inStatefulStructure(section)) return;
    if (!section.parent) return UNSELECTED;
    if (section.renderedBy) {
      const paramSets = reduce(section.renderedBy, addCallParams, undefined);
      // A body whose var is passed elsewhere renders past its calls too.
      return isOnlyCalled(section)
        ? paramSets
        : sourcesUtil.add(paramSets, UNSELECTED);
    }
    const around = getSelectingParamsAround(section.parent);
    const own = section.branchExpr && getOwnSelectedStructure(section);
    return own ? reduce(around, addEither, undefined, own) : around;
  },
  undefined,
);

function addCallParams(paramSets: SortedOpt<Sources>, call: KnownTagExtra) {
  return sourcesUtil.union(
    paramSets,
    getSelectingParamsAround(call.childScopeBinding.section),
  );
}

// Adds the content site selected by either params.
function addEither(
  paramSets: SortedOpt<Sources>,
  params: Sources,
  other: Sources,
) {
  return sourcesUtil.add(paramSets, mergeSources(params, other));
}

function someReaches(
  { binding, properties }: NonNullable<Section["derives"]>,
  reaches: (key: [Binding, Opt<string> | true]) => boolean,
) {
  return some(binding, (part) => reaches(getWalkKey(part, properties)));
}

function isPatchedCall(call: KnownTagExtra) {
  return !inStatefulStructure(call.childScopeBinding.section);
}

// A branch body whose branch expression has a state reason (or nested in one), or
// that every content site or call makes stateful, its call's `<let>`s included.
export const isStatefulStructure = createPassMemo((section: Section) => {
  // An optional branch or a dynamic tag body the client renders by its branch
  // expression, or a body every content site or call renders stateful.
  return (
    (isPatch() &&
      (!section.branch || isOptionalBranch(section)) &&
      !!section.branchExpr &&
      hasStatefulBranchExpr(section)) ||
    getStatefulConsumers(section) === "every" ||
    isStatefulAtEveryContentSite(section)
  );
}, false);

// An `<await>` body holding no `<let>`, section or node a patch keys: the client renders all of it
// from what it holds, so its shell is its whole server render.
export const rendersOnlyItsValue = createPassMemo(
  (body: Section) =>
    !body.children.length &&
    !some(body.bindings, isLetBinding) &&
    !hasPatchKeyedNodes(body) &&
    (hasStatefulBranchExpr(body) ||
      !!getSourcesForExpr(body.branchExpr!)?.param),
  false,
);

function isLetBinding(binding: Binding) {
  return binding.type === BindingType.let;
}

// The client renders the body, or settles an `<await>` body's promise, by its branch
// expression: client state or every call passing state picks it, or stateful structure holds it.
export function hasStatefulBranchExpr(body: Section) {
  const sources = getSourcesForExpr(body.branchExpr!);
  return (
    !!sources?.state ||
    inStatefulStructure(body.parent!) ||
    isPassedStateByEveryCall(sources)
  );
}

// Params of `<define>` bodies that every call passes client state, where nothing
// else renders the bodies: each group's, or (`anyGroup`) one group's.
export function isPassedStateByEveryCall(
  sources: Sources | undefined,
  anyGroup?: boolean,
) {
  let passes = !anyGroup && !!sources?.param;
  forEachParamGroup(sources?.param, (body, params) => {
    const groupPasses =
      !!body.derives &&
      !someContentRead(body, isAnyRead) &&
      everyCallPasses(body, params, hasClientState);
    passes = anyGroup ? passes || groupPasses : passes && groupPasses;
  });
  return passes;
}

// Whether every call of the `<define>` body passes the params what `test` holds of.
function everyCallPasses(
  body: Section,
  params: Sources["param"],
  test: (sources: Sources | undefined) => boolean,
) {
  return !someCallPasses(body, params, (sources) => !test(sources));
}

function isAnyRead() {
  return true;
}

// What selects the section: a branch's expression (a dynamic tag's name too), or for content
// the call site expression passing it and the params that alone decide who renders it.
function getStructureSources(section: Section) {
  if (isOptionalBranch(section) || (!section.branch && section.branchExpr)) {
    return section.branchExpr && getSourcesForExpr(section.branchExpr);
  }
  if (!section.branch && section.derives) {
    return mergeSources(
      getParamSelectedRendererReason(section),
      getSourcesForDerived(section.derives),
    );
  }
}

// Content's renderer reason where params alone decide who renders it: each call guards it,
// and every content site is seen. A read handing the content on may render it by any state.
export function getParamSelectedRendererReason(content: Section) {
  const reason = getRendererReason(content);
  return isGuardedReason(reason) && !getContentSites(content.derives!).unseen
    ? reason
    : undefined;
}

// The sources of each branch around it (inclusive) selected by params alone,
// param-selected structure: a call passing them state hands it to the client.
export const getParamSelectedStructure = createPassMemo(
  (section: Section): Sources[] | undefined => {
    const { parent, renderedBy } = section;
    // A `<define>` body sits in the structure around each call rendering it.
    const chain =
      parent &&
      (renderedBy
        ? reduce(renderedBy, addCallStructure)
        : getParamSelectedStructure(parent));
    const sources = getOwnSelectedStructure(section);
    return sources ? chain?.concat(sources) || [sources] : chain;
  },
  undefined,
);

// The sources selecting the section itself by params alone, where a patch writes it.
const getOwnSelectedStructure = createPassMemo((section: Section) => {
  const sources = patchFillsSection(section)
    ? getStructureSources(section)
    : undefined;
  return sources?.param && !sources.state ? sources : undefined;
}, undefined);

function addCallStructure(
  structure: Sources[] | undefined,
  call: KnownTagExtra,
) {
  const around = getParamSelectedStructure(call.childScopeBinding.section);
  return structure && around ? structure.concat(around) : structure || around;
}

// A call input its callee keeps per instance where a patch renders the call: its
// own fill or holes where its group is the server's, a filled intersection where it mixes.
export function calleeKeepsInput(
  section: Section,
  expr: t.NodeExtra | undefined,
) {
  if (!patchFillsSection(section)) return false;
  const sources = expr && getSourcesForExpr(expr);
  return !sources?.state && hasParamOrGlobalSource(sources);
}

// The params a branch or loop expression derives from are structural where
// a caller passes them: a template's, or a `<define>` body's.
export function recordStructuralParams(sources: Sources | undefined) {
  for (const [section, group] of getCallerParamGroups(sources?.param)) {
    addCallerParams(section, "structuralParams", group);
  }
}

// The params an `<await>`'s promise derives from are awaited where a caller
// passes them: a template's, or a `<define>` body's.
export function recordAwaitedParams(sources: Sources | undefined) {
  for (const [section, group] of getCallerParamGroups(sources?.param)) {
    addCallerParams(section, "awaitedParams", group);
  }
}

// Whether a param reason group (one section's params) holds an awaited one.
export function hasAwaitedParam(group: ParamReasonGroup) {
  return bindingUtil.intersects(group, first(group).section.awaitedParams);
}

// Whether a param reason group (one section's params) holds a structural one.
export function hasStructuralParam(group: ParamReasonGroup) {
  return bindingUtil.intersects(group, first(group).section.structuralParams);
}

// Whether a patch renders the branches or loop rows at the node: it writes
// the node's section, and none is stateful (a chain with one is the client's).
export function patchesBranchesAt(binding: Binding) {
  return (
    patchFillsSection(binding.section) &&
    !some(binding.branchBodies, isStatefulStructure)
  );
}

// A known child renders at the node, which holds the child's scope.
export function isKnownChildNode(binding: Binding) {
  return !!binding.section.knownTags?.some(
    (tagExtra) => tagExtra.childScopeBinding === binding,
  );
}
