import { getProgram } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import {
  type Binding,
  BindingType,
  type Intersection,
  type ParamBinding,
  bindingUtil,
  isDirectAlias,
  isIndexProperty,
  propertiesUtil,
} from "./bindings";
import {
  createOutputMemo,
  createPassMemo,
  createPathKeys,
  resetPassMemos,
} from "./cyclic-memo";
import { addKnownTagReasons, type KnownTagExtra } from "./known-tag";
import { isPatch } from "./marko-config";
import { addFunctionReasons, referencesByFn } from "./module-registrations";
import {
  at,
  concat,
  every,
  first,
  forEach,
  includes,
  type Opt,
  push,
  reduce,
  rest,
  size,
  some,
} from "./optional";
import { ensurePatchReasonGroups } from "./patch/refresh";
import { mayRenderOnClient } from "./patch/structure";
import {
  addOwnerReason,
  addReason,
  addRerunReason,
  getReasonsVersion,
  getSourcesForDerived,
  getSourcesForExpr,
  getSourcesForReferencedBindings,
  isGuardedReason,
  type KnownExprs,
  mapParamBindingToExpr,
  mapParamReason,
  type Reason,
} from "./reasons";
import {
  type Read,
  type ReferencedExtra,
  getConstantBindings,
  getConstantBindingsInFunction,
  getReferencedBindings,
  getReferencedBindingsInFunction,
  getValueReferences,
  getBindingsDerivedFrom,
  isInitialValue,
} from "./references";
import {
  ensureReasonGroups,
  forEachSection,
  getDynamicClosureIndex,
  getRendererReason,
  isContentRender,
  isDynamicClosure,
  isSameOrAncestorSection,
  type Section,
  solveCalls,
} from "./sections";
import { findSlot, ensureSlot, SlotKind } from "./slots";
import {
  ALWAYS,
  globalSources,
  type Sources,
  isCoveredParam,
  isSupersetSources,
  mergeSources,
  sharesSources,
  withGlobal,
  withSources,
} from "./sources";
import {
  getSectionWriteReason,
  getSlotWriteReason,
  isEverWritten,
} from "./write-guard";

export function solveReasons(
  intersectionsBySection: Map<Section, Intersection[]>,
) {
  // Rules that follow other reasons repeat until none moves; every
  // write merges, so they only grow and this settles, even through cycles.
  let reasonsVersion: number;
  do {
    reasonsVersion = getReasonsVersion();
    resetPassMemos();
    forEachSection((section) =>
      addIntersectionReasons(section, intersectionsBySection.get(section)),
    );
    forEachSection(addClosureReasons);
    forEachSection(addCallOwnerReasons);
    addRegisteredFnReasons();
  } while (reasonsVersion !== getReasonsVersion());
  // Once slot reasons settle, only a call can gain work from another section.
  solveCalls((section) => solveSectionReasons(section, intersectionsBySection));
  forEachSection(settleRenderer);
}

// What translate reads of who reads the section's renderer.
function settleRenderer(section: Section) {
  const reason = getRendererReason(section);
  // Content no render writes is never revived, so nothing registers it.
  section.rendererReason = isEverWritten(section, reason) ? reason : undefined;
  section.landsRetained = landsRetained(section);
}

// Whether a retained input takes the section's content.
export function landsRetained({ derives }: Section) {
  return (
    !!derives && some(derives.binding, landsRetainedAt, derives.properties)
  );
}

// A scope is written when any slot in it is; its guards test the groups of each
// slot's write reason and of the scope's, guarded only where the reason is.
function solveSectionReasons(
  section: Section,
  intersectionsBySection: Map<Section, Intersection[]>,
) {
  addKnownTagReasons(section);
  let { reason } = section;
  for (const slot of section.slots) {
    reason = mergeSources(reason, slot.reason);
    ensureReasonGroups(section, getSlotWriteReason(slot));
  }
  section.reason = reason;
  if (isGuardedReason(reason)) {
    ensureReasonGroups(section, getSectionWriteReason(section));
  }
  // Groups lay out the mask callers pack: one per set of params a runtime
  // question asks of, whether the client reads a write and what sources a patch's.
  if (isPatch()) {
    ensurePatchReasonGroups(section, intersectionsBySection.get(section));
  }
}

// An intersection member is read when its partners' sources change, unless
// those changes always recompute it.
function addIntersectionReasons(
  section: Section,
  intersections: Intersection[] | undefined,
) {
  if (!intersections) return;
  for (const intersection of intersections) {
    const all = intersection.length > 2 && getDisjointSources(intersection);
    if (all) {
      // Every other source can change without recomputing this member.
      for (const member of intersection) {
        const own = member.sources!;
        addMemberReason(
          section,
          member,
          withSources(
            all,
            bindingUtil.difference(all.state, own.state),
            bindingUtil.difference(all.param, own.param),
          ),
        );
      }
    } else {
      for (const member of intersection) {
        for (const partner of intersection) {
          if (member === partner) continue;
          // A patch changing a global can run the intersection while the
          // client holds this member. Keep its own sources beside its partner's.
          if (partner.sources?.global) {
            addMemberReason(
              section,
              member,
              mergeSources(member.sources, partner.sources),
            );
          } else if (
            !isSupersetSources(member, partner) ||
            hasReadIntermediate(member, partner)
          ) {
            addMemberReason(section, member, partner.sources);
          }
        }
      }
    }
  }
}

// A shared source or a property covered by its root makes the union smaller
// than the sum. Those members need the individual recomputation checks.
function getDisjointSources(intersection: Intersection) {
  let count = 0;
  for (const { sources } of intersection) {
    if (!sources || sources.global || sources.always) return;
    count += size(sources.state) + size(sources.param);
  }
  const all = getSourcesForReferencedBindings(intersection)!;
  if (size(all.state) + size(all.param) === count) return all;
}

// A changed `$global` key re-runs what reads it wherever the client holds the values it reads,
// which each keep the key's source beside their own sources.
export function addGlobalReadReasons(section: Section) {
  if (section.globalReadExprs) {
    for (const expr of section.globalReadExprs) {
      forEach(getReferencedBindings(expr), addOwnSourcesReason, section);
      forEach(getConstantBindings(expr), addOwnSourcesReason, section);
    }
  }
}

function addOwnSourcesReason(member: Binding, section: Section) {
  addMemberReason(section, member, withGlobal(member.sources, true));
}

// Work a changed `$global` key re-runs reads the member, but a member that is state is read by its
// joins in any structure, since no patch fills one (it writes the partner instead).
function addMemberReason(
  section: Section,
  member: Binding,
  reason: Reason | undefined,
) {
  if (reason) {
    // Even an always written ancestor needs its owner chain.
    if (member.section !== section) {
      addOwnerReason(
        section,
        member.section,
        mergeSources(member.sources, reason),
      );
    }
    if (member.sources?.state) addReason(ensureSlot(member), reason);
    else addRerunReason(ensureSlot(member), reason);
  }
}

// Whether `member` reads `partner`'s sources through a binding with readers,
// whose dirty check then holds the resumed value and can skip `member`.
function hasReadIntermediate(member: Binding, partner: Binding): boolean {
  const visited = new Set<Binding>();
  return reads(member);

  function reads(binding: Binding, call?: ReturnCall): boolean {
    const tag = binding.returnedBy;
    if (tag?.section) {
      for (let outer = call; outer; outer = outer.caller) {
        if (outer.tag === tag) return false;
      }
      return some(getReferencedBindings(tag.section.returnValueExpr), visit, {
        tag,
        seen: new Set<Binding>(),
        caller: call,
      });
    }
    // Keeping the same dynamic tag runs only its params. Its return can stay unchanged.
    if (tag && binding.sources?.state !== binding) return true;
    return some(getBindingsDerivedFrom(binding), visit, call);
  }

  function visit(from: Binding, call?: ReturnCall, stored = false): boolean {
    // A definition can read a binding from outside its body.
    while (call && !isSameOrAncestorSection(call.tag.section!, from.section))
      call = call.caller;
    if (!sharesSources(atCaller(from.sources, call), partner.sources))
      return false;
    if (
      !call &&
      (bindingUtil.has(partner.sources!.state, from) ||
        some(partner.sources!.param, isCoveredParam, from as ParamBinding))
    )
      return false;

    stored ||= !!atCaller(findSlot(from)?.reason, call);
    if (
      call &&
      from.type === BindingType.param &&
      from.section === call.tag.section
    ) {
      const passed = mapParamBindingToExpr(
        call.tag.exprs!,
        from as ParamBinding,
      );
      // A parameter passed the source itself changes whenever the source does.
      if (
        passed &&
        !Array.isArray(passed) &&
        passed.read &&
        !passed.read.properties &&
        includes(passed.derives, from)
      )
        return visit(passed.read.binding, call.caller, stored);
      return stored || some(getValueReferences(passed), visit, call.caller);
    }
    if (stored) return true;
    const seen = call ? call.seen : visited;
    if (seen.has(from)) return false;
    seen.add(from);
    return reads(from, call);
  }
}

interface ReturnCall {
  seen: Set<Binding>;
  tag: NonNullable<Binding["returnedBy"]>;
  caller: ReturnCall | undefined;
}

function atCaller(sources: Sources | undefined, call: ReturnCall | undefined) {
  for (; call && sources; call = call.caller) {
    const { section, exprs } = call.tag;
    sources = mapParamReason(section!, sources, exprs!);
  }
  return sources;
}

// `sources` less the closure's own, whose change recomputes it before creating
// a branch that reads it, unless a read binding's dirty check skips that.
function withoutOwnSources(closure: Binding, sources: Sources | undefined) {
  const own = closure.sources;
  if (!sources || !own || hasReadIntermediate(closure, closure)) {
    return sources;
  }
  const state = bindingUtil.difference(sources.state, own.state);
  const param = bindingUtil.filter(sources.param, isUncoveredParam, own.param);
  return withSources(sources, state, param);
}

function isUncoveredParam(binding: Binding, params: Sources["param"]) {
  return !isCoveredParam(binding, params);
}

// What creates a section anew on the client: a branch's expression, or for
// content given to a tag, what reads its renderer and the expression passing it.
function getBranchExprReason(section: Section) {
  const { derives, branchExpr } = section;
  if (derives) {
    let reason = mergeSources(
      getRendererReason(section),
      getSourcesForDerived(derives),
    );
    // A direct call renders the body in place, so what creates a section from
    // the call up to the define (or the body, for a recursive call) creates it.
    forEach(section.renderedBy, (call) => {
      const callSection = call.childScopeBinding.section;
      reason = mergeSources(
        reason,
        getBranchExprReasonUntil(
          callSection,
          isSameOrAncestorSection(section, callSection)
            ? section
            : section.parent!,
        ),
      );
    });
    return reason;
  }
  // An `<await>`'s promise settles into the body its owner made.
  if (section.branch?.kind === "await") return;
  return branchExpr ? getSourcesForExpr(branchExpr) : ALWAYS;
}

// What creates `section`, or a section between it and `ancestor`, anew on the
// client (always, still with its sources, when anything can).
export function getBranchExprReasonUntil(section: Section, ancestor: Section) {
  let reason: Sources | undefined;
  for (let cur = section; cur !== ancestor; cur = cur.parent!) {
    reason = mergeSources(reason, getBranchExprReason(cur));
  }
  return reason;
}

// A loop key a section reads in place takes a closure's reasons, and a closure's
// signal also reaches the section through subscriber sets where no branch links them.
function addClosureReasons(section: Section) {
  forEach(section.referencedConstants, addClosureReason, section);
  forEach(section.referencedClosures, addReferencedClosureReasons, section);
}

function addReferencedClosureReasons(closure: Binding, section: Section) {
  addClosureReason(closure, section);
  const { sources } = closure;
  if (sources && isDynamicClosure(section, closure)) {
    // A changed `$global` key re-runs a closure reading it alone from any structure, a patch's
    // write included, so its set is read wherever the client may render a subscriber.
    const reason =
      sources.state || sources.param
        ? sources
        : mayRenderOnClient(section) && ALWAYS;
    addReason(ensureSlot(closure, SlotKind.ClosureScopes), reason);
    if (getDynamicClosureIndex(closure, section)) {
      addReason(
        ensureSlot(closure, SlotKind.ClosureSignalIndex, section),
        reason,
      );
    }
  }
}

// A closure a section reads is read whenever a branch or content between the
// read and the closure's own section is created, unless that recomputes it.
function addClosureReason(binding: Binding, section: Section) {
  const sourceSection = binding.section;
  const branchesReason = getBranchExprReasonUntil(section, sourceSection);
  addReason(
    ensureSlot(binding),
    branchesReason?.always
      ? branchesReason
      : withoutOwnSources(binding, branchesReason),
  );
  if (isDynamicClosure(section, binding)) {
    addOwnerReason(
      section,
      sourceSection,
      withGlobal(branchesReason, undefined),
    );
  }
  // A changed `$global` key renders the nearest section whose branch expression reason reads it,
  // linked to its owner, so a read below reaches the closure through the owner chain above it.
  if (branchesReason?.global) {
    let branch = section;
    while (!getBranchExprReason(branch)?.global) branch = branch.parent!;
    addOwnerReason(branch.parent!, sourceSection, globalSources);
  }
}

// A call links its body's scope to the body's owner as the calling scope is
// created, reading the owner chain between them.
function addCallOwnerReasons(body: Section) {
  if (body.readsOwner) {
    forEach(body.renderedBy, addCallOwnerReason, body.parent!);
  }
}

function addCallOwnerReason(call: KnownTagExtra, owner: Section) {
  const callSection = call.childScopeBinding.section;
  addOwnerReason(
    callSection,
    owner,
    getBranchExprReasonUntil(callSection, owner),
  );
}

// Client code reading a function reads what the function references, owners
// included.
function addRegisteredFnReasons() {
  addFunctionReasons();
  for (const fn of referencesByFn.keys()) {
    const reason = fn.reason;
    if (reason) {
      // A function reads its values as the work calling it does, a `$global` key's re-run included.
      const addReadReason = (binding: Binding) => {
        addRerunReason(ensureSlot(binding), reason);
        if (binding.section !== fn.section) {
          addOwnerReason(fn.section, binding.section, reason);
        }
      };
      forEach(getReferencedBindingsInFunction(fn), addReadReason);
      forEach(getConstantBindingsInFunction(fn), addReadReason);
    }
  }
}

// Who reads a value through its aliases and derives links (a cyclic graph):
// what rereads it after resume, and the `LANDS_*` bits of the reads it lands in.
interface Readers {
  reason: undefined | Reason;
  lands: number;
}

// Lands in a retained read, where client code may read it as is.
const LANDS_RETAINED = 1;
// Reaches a retained read as more than a dynamic tag's name.
const LANDS_RETAINED_INPUT = 2;
// Lands in a read rendering it as content (`isContentRender`).
const LANDS_CONTENT_RENDER = 4;
// Reaches the initial value of an uncontrolled `<let>` read after resume.
const LANDS_INITIAL_VALUE = 8;

const UNREAD: Readers = { reason: undefined, lands: 0 };

const ALWAYS_READ: Readers = { reason: ALWAYS, lands: 0 };

// One key per binding and path, shared by every memo and walk asking for it.
export const getWalkKey = createPathKeys<Binding>();

export function getReasonForBinding(
  binding: Binding,
  properties: Opt<string>,
  exprs: KnownExprs | undefined,
): undefined | Reason {
  return readersOf(bindingReaders, binding, properties, exprs).reason;
}

// An expression's `getReasonForBinding`: what rereads its value after resume,
// which the server writes it for.
export function getReasonForExpr(extra: t.NodeExtra): undefined | Reason {
  return extra.isEffect ? ALWAYS : exprReaders(extra).reason;
}

function landsRetainedAt(binding: Binding, properties: Opt<string>) {
  return !!(
    bindingReaders(getWalkKey(binding, properties)).lands & LANDS_RETAINED_INPUT
  );
}

// Where content renders: its content sites in the template it is passed to, its
// deep sites past a further call, or else `unseen`, where a read hands it on.
export function getContentSites({
  binding,
  properties,
}: NonNullable<Section["derives"]>) {
  return reduce(binding, joinSitesAt, NO_SITES, properties);
}

function joinSitesAt(
  sites: ContentSites,
  binding: Binding,
  properties: Opt<string>,
) {
  return joinSites(sites, getSitesAt(getWalkKey(binding, properties)));
}

interface ContentSites {
  unseen: boolean;
  sites?: Opt<t.MarkoTagExtra>;
  deepSites?: Opt<t.MarkoTagExtra>;
}

const NO_SITES: ContentSites = { unseen: false };

const UNSEEN_SITES: ContentSites = { unseen: true };

// The content sites of a value passed at a binding and path, shared by every
// content section passed there.
const getSitesAt = createOutputMemo(
  ([binding, properties]: [Binding, Opt<string> | true]): ContentSites => {
    let sites: Opt<t.MarkoTagExtra>;
    let deepSites: Opt<t.MarkoTagExtra>;
    const unseen = someReachedRead(
      binding,
      properties,
      (read, reader, pastCall) => {
        if (read.isEffect) return false;
        // A read deriving nothing may hand it on to render anywhere: a spread, a
        // native element's `content=` or a class component's body.
        if (!isNamedBy(read, reader)) return !read.derives;
        if (pastCall) {
          deepSites = push(deepSites, read);
        } else {
          sites = push(sites, read);
        }
        return false;
      },
    );
    return unseen ? UNSEEN_SITES : { unseen, sites, deepSites };
  },
  NO_SITES,
);

function joinSites(a: ContentSites, b: ContentSites): ContentSites {
  return a === NO_SITES
    ? b
    : a.unseen || b.unseen
      ? UNSEEN_SITES
      : {
          unseen: false,
          sites: concat(a.sites, b.sites),
          deepSites: concat(a.deepSites, b.deepSites),
        };
}

// A patch can re-run a join reading a `<let>`, so its initial value
// also counts as retained when deciding whether to register a function.
export function getReasonForFunction(
  extra: t.NodeExtra,
  fnExtra: t.NodeExtra | undefined,
): undefined | Reason {
  if (
    extra.retained ||
    extra.isEffect ||
    (isPatch() && isReadInitialValue(extra))
  ) {
    return ALWAYS;
  }
  // A call of the function itself hands on only its result.
  const readers =
    extra === fnExtra
      ? computeExprReaders(extra, FN_READERS_STEP)
      : exprReaders(extra);
  return readers.lands & (LANDS_RETAINED | LANDS_INITIAL_VALUE)
    ? ALWAYS
    : readers.reason;
}

// Whether the value lands somewhere retained (itself included) as more than a
// dynamic tag's name.
export function landsRetainedAsInput(extra: t.NodeExtra) {
  return (
    !!extra.retained || !!(exprReaders(extra).lands & LANDS_RETAINED_INPUT)
  );
}

// A dynamic tag merges its reads. The original attributes tell us whether a
// known template passes content to a retained input or only renders it.
export function needsContentBind(read: ReferencedExtra, binding: Binding) {
  if (!read.retained) return false;
  return "tagNameTemplates" in read && read.tagNameTemplates
    ? !every(binding.reads?.get(read), isNameOrUnretainedInput)
    : !isNamedBy(read, binding);
}

function isNameOrUnretainedInput({ extra }: Read) {
  const root = extra.exprRoot;
  if (root?.tagName) return true;
  if (!root?.derives) return false;
  // A script or return can read the content even when no retained input holds it.
  const { lands, reason } = exprReaders(root);
  return !(lands & LANDS_RETAINED_INPUT) && !reason;
}

// Whether the value reaches, or is, the initial value of an uncontrolled `<let>`
// that client code reads after resume.
export function landsInitialValue(extra: t.NodeExtra) {
  return (
    isReadInitialValue(extra) ||
    !!(exprReaders(extra).lands & LANDS_INITIAL_VALUE)
  );
}

// Whether the value lands in a read rendering it as content.
export function isRenderedContent(binding: Binding) {
  return !!(
    bindingReaders(getWalkKey(binding, true)).lands & LANDS_CONTENT_RENDER
  );
}

// Whether `test` passes a read the content reaches (`someReachedRead`).
export function someContentRead(content: Section, test: ReadTest) {
  const { binding, properties } = content.derives!;
  return some(binding, (part) => someReachedRead(part, properties, test));
}

// Whether `test` passes a read the expression's value reaches (`someReachedRead`).
export function someExprRead(extra: t.NodeExtra, test: ReadTest) {
  const walk = createWalk(test);
  forEachDerivedStep(extra, undefined, undefined, WALK_STEP, walk);
  return walk.found;
}

function computeExprReaders(extra: t.NodeExtra, step: Step<Folding>): Readers {
  const folding: Folding = {
    readers: isReturned(extra) ? ALWAYS_READ : UNREAD,
    head: undefined,
  };
  forEachDerivedStep(extra, undefined, undefined, step, folding);
  return folding.readers;
}

// Who reads a binding the value reaches, in this program's terms: past a call,
// the callee's reason maps through what the call passes.
function readersOf(
  readers: typeof bindingReaders,
  binding: Binding,
  path: Opt<string> | true,
  exprs: KnownExprs | undefined,
): Readers {
  const linked = readers(getWalkKey(binding, path));
  return exprs && linked.reason
    ? {
        reason: mapParamReason(binding.section, linked.reason, exprs),
        lands: linked.lands,
      }
    : linked;
}

// Where a path into `part` lands in a derives `binding`: the same path when
// it is `part` or spreads it as is, an item's path when iterating it, or whole.
function getDerivedPath(
  extra: t.NodeExtra,
  binding: Binding,
  part: Binding | undefined,
  properties: Opt<string> | true | undefined,
): Opt<string> | true {
  if (properties === undefined || properties === true || !part) return true;
  if (isReferenceTo(extra, part) || bindingUtil.has(extra.spreadFrom, part)) {
    return properties;
  }
  const iterates = binding.iterates;
  if (iterates && isReferenceTo(iterates.expr, part)) {
    if (iterates.type === "in") return concat("1", rest(properties));
    // An `of` item is an array's index or an attribute tag itself (its first
    // item); paths only start at attribute tag bodies, so no other iterable.
    return concat(
      "0",
      isIndexProperty(first(properties)) ? rest(properties) : properties,
    );
  }
  return true;
}

// The expression is `binding` itself, not something computed from it.
function isReferenceTo(extra: t.NodeExtra, binding: Binding) {
  const { read } = extra;
  return (
    !!read &&
    read.properties === undefined &&
    read.binding.canonical === binding.canonical
  );
}

// A destructured property or rest of the value (a direct alias is not).
function isPartOf(binding: Binding, value: Binding | undefined) {
  return !!value && binding.aliasOf === value && !isDirectAlias(binding);
}

function computeBindingReaders(
  [binding, properties]: [Binding, Opt<string> | true],
  step: Step<Folding>,
): Readers {
  if (isLeftOut(binding, properties)) return UNREAD;
  const head =
    properties === true || properties === undefined
      ? undefined
      : first(properties);
  const reason = findSlot(binding)?.reason;
  const folding: Folding = {
    readers: reason ? { reason, lands: 0 } : UNREAD,
    head,
  };
  forEachStep(binding, properties, step, folding);
  return folding.readers;
}

interface Folding {
  readers: Readers;
  head: string | undefined;
}

const READERS_STEP: Step<Folding> = {
  land(folding, read, binding) {
    folding.readers = landIn(folding.readers, read, binding, folding.head);
    return READERS_STEP;
  },
  reach(folding, binding, path, exprs) {
    folding.readers = mergeReaders(
      folding.readers,
      readersOf(bindingReaders, binding, path, exprs),
    );
  },
};

// A function its binding holds as it is: a value a read computes from it may
// give it back, so that read's derives go on as `READERS_STEP` follows them.
const FN_READERS_STEP: Step<Folding> = {
  land(folding, read, binding) {
    // A call hands on its result; an effect calling it reads the slot, which
    // has its own reason.
    if (every(binding.reads!.get(read), isInvokedRead)) return;
    folding.readers = landIn(folding.readers, read, binding, folding.head);
    return isReferenceTo(read, binding) ? FN_READERS_STEP : READERS_STEP;
  },
  reach(folding, binding, path, exprs) {
    folding.readers = mergeReaders(
      folding.readers,
      readersOf(fnReaders, binding, path, exprs),
    );
  },
};

const exprReaders = createPassMemo(computeExprReaders, UNREAD, READERS_STEP);

// A binding's answer is per asked path: the value itself, one of its
// properties (a destructured part), or the whole with every property.
const bindingReaders = createPassMemo(
  computeBindingReaders,
  UNREAD,
  READERS_STEP,
);

// The same for a function the binding holds as it is.
const fnReaders = createPassMemo(
  computeBindingReaders,
  UNREAD,
  FN_READERS_STEP,
);

// What a read the binding's value lands in adds: its bits, and an always reason
// where the template returns it or an effect reads it (other than as content).
function landIn(
  readers: Readers,
  read: ReferencedExtra,
  binding: Binding,
  head: string | undefined,
): Readers {
  if (read.isEffect) {
    return head === "content" &&
      read.rendersContent &&
      bindingUtil.has(read.spreadFrom, binding)
      ? readers
      : mergeReaders(readers, ALWAYS_READ);
  }
  return withLands(
    isReturned(read) ? mergeReaders(readers, ALWAYS_READ) : readers,
    getLandingBits(read, binding),
  );
}

function mergeReaders(a: Readers, b: Readers): Readers {
  if (a === UNREAD) return b;
  if (b === UNREAD) return a;
  const reason = mergeSources(a.reason, b.reason);
  const lands = a.lands | b.lands;
  if (reason === a.reason && lands === a.lands) return a;
  if (reason === b.reason && lands === b.lands) return b;
  return { reason, lands };
}

function withLands(readers: Readers, lands: number): Readers {
  return (readers.lands | lands) === readers.lands
    ? readers
    : { reason: readers.reason, lands: readers.lands | lands };
}

// The bits a read the binding's value lands in adds: only a retained one counts.
function getLandingBits(read: ReferencedExtra, binding: Binding) {
  return (
    (read.retained
      ? isNamedBy(read, binding)
        ? LANDS_RETAINED
        : LANDS_RETAINED | LANDS_RETAINED_INPUT
      : 0) | (isPatch() ? getPatchLandingBits(read) : 0)
  );
}

function getPatchLandingBits(read: ReferencedExtra) {
  return (
    (isContentRender(read) ? LANDS_CONTENT_RENDER : 0) |
    (isReadInitialValue(read) ? LANDS_INITIAL_VALUE : 0)
  );
}

function isReadInitialValue(read: t.NodeExtra) {
  return isInitialValue(read) && some(read.derives, isReadAfterResume);
}

// A `<let>` read after resume; in a patch build, one rendered as content too: a patch
// reaches the instance its client-picked value resumed (a dynamic tag it names).
function isReadAfterResume(binding: Binding) {
  const readers = bindingReaders(getWalkKey(binding, true));
  return !!(
    readers.reason ||
    (isPatch() && readers.lands & LANDS_CONTENT_RENDER)
  );
}

// A dynamic tag reads the value only as its name.
export function isNamedBy(read: ReferencedExtra, binding: Binding) {
  return every(binding.reads?.get(read), isTagNameRead);
}

function isTagNameRead({ extra }: Read) {
  return !!extra.exprRoot?.tagName;
}

// The path names a property the binding (a rest) leaves out.
export function isLeftOut(binding: Binding, properties: Opt<string> | true) {
  return (
    properties !== undefined &&
    properties !== true &&
    propertiesUtil.has(binding.excludeProperties, first(properties))
  );
}

// Each step a value at `properties` takes through its aliases and derives links:
// a read it lands in, or a binding and path it goes on to (past a call, its `exprs`).
export function forEachStep<S>(
  binding: Binding,
  properties: Opt<string> | true,
  step: Step<S>,
  state: S,
) {
  // A property is read with the value it is read from.
  const aliased = binding.aliasOf;
  if (properties !== true && aliased) {
    step.reach(state, aliased, concat(binding.property, properties), undefined);
  }
  if (binding.reads) {
    for (const read of binding.reads.keys()) {
      const next = step.land(state, read, binding);
      if (next && !read.isEffect) {
        forEachDerivedStep(read, binding, properties, next, state);
      }
    }
  }
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      step.reach(state, alias, properties, undefined);
    }
  }
  if (properties === true) {
    if (binding.propertyAliases) {
      for (const part of binding.propertyAliases.values()) {
        step.reach(state, part, true, undefined);
      }
    }
  } else if (properties !== undefined) {
    const property = first(properties);
    let part = binding.propertyAliases?.get(property);
    if (part) step.reach(state, part, rest(properties), undefined);
    if (binding.aliases) {
      for (const alias of binding.aliases) {
        part = alias.propertyAliases?.get(property);
        if (part) step.reach(state, part, rest(properties), undefined);
      }
    }
  }
}

// The bindings a read derives, at the path into `part` it carries; none past the
// template's return, nor `part`'s own destructured parts (they answer for their path).
function forEachDerivedStep<S>(
  read: t.NodeExtra,
  part: Binding | undefined,
  properties: Opt<string> | true | undefined,
  step: Step<S>,
  state: S,
) {
  const { derives } = read;
  if (!isReturned(read)) {
    for (let i = 0; i < size(derives); i++) {
      const binding = at(derives, i)!;
      if (!isPartOf(binding, part)) {
        step.reach(
          state,
          binding,
          getDerivedPath(read, binding, part, properties),
          // Only a param the call sets is past it; its tag variable is not.
          binding.exposed ? read.callSiteExprs : undefined,
        );
      }
    }
  }
}

export interface Step<S> {
  /** Lands the value in a read: the step that follows what the read derives, or
   * none where the read hands none of the value on. */
  land(state: S, read: ReferencedExtra, binding: Binding): Step<S> | undefined;
  reach(
    state: S,
    binding: Binding,
    path: Opt<string> | true,
    exprs: KnownExprs | undefined,
  ): void;
}

function isInvokedRead(read: Read) {
  return !!read.extra.invoked;
}

function isReturned(extra: t.NodeExtra) {
  return extra === getProgram().node.extra.section!.returnValueExpr;
}

type ReadTest = (
  read: ReferencedExtra,
  reader: Binding,
  pastCall: boolean,
) => boolean;

// Whether `test` passes a read the value at `properties` reaches, given the binding
// reading it and whether past a call.
export function someReachedRead(
  binding: Binding,
  properties: Opt<string> | true,
  test: ReadTest,
) {
  const walk = createWalk(test);
  walkFrom(walk, binding, properties);
  return walk.found;
}

function createWalk(test: ReadTest): Walk {
  return {
    test,
    found: false,
    pastCall: false,
    walked: new Set(),
    walkedPastCall: new Set(),
  };
}

interface Walk {
  test: ReadTest;
  found: boolean;
  pastCall: boolean;
  // Each binding and path is walked once, and once more past a call.
  walked: Set<object>;
  walkedPastCall: Set<object>;
}

const WALK_STEP: Step<Walk> = {
  land(walk, read, binding) {
    walk.found ||= walk.test(read, binding, walk.pastCall);
    return WALK_STEP;
  },
  reach(walk, binding, path, exprs) {
    const { pastCall } = walk;
    walk.pastCall ||= !!exprs;
    walkFrom(walk, binding, path);
    walk.pastCall = pastCall;
  },
};

function walkFrom(
  walk: Walk,
  binding: Binding,
  properties: Opt<string> | true,
) {
  const seen = walk.pastCall ? walk.walkedPastCall : walk.walked;
  const key = getWalkKey(binding, properties);
  if (walk.found || seen.has(key) || isLeftOut(binding, properties)) return;
  seen.add(key);
  forEachStep(binding, properties, WALK_STEP, walk);
}
