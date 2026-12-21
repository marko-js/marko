// Patch fill decisions: which bindings a patch fills or writes, fill identity,
// and what a created scope runs.
import type * as t from "@marko/compiler/types";

import {
  type Binding,
  bindingUtil,
  BindingType,
  type Intersection,
  isDirectAlias,
  isSectionParam,
  type ParamBinding,
  type ReferencedBindings,
  someValueAlias,
  someDirectAlias,
  someBindingRead,
  someReadOf,
  someDerivedRead,
  someReadIn,
  getAliasRoot,
} from "../bindings";
import { createOutputMemo, createPassMemo } from "../cyclic-memo";
import { isLazyRead, readsValuesOnResume } from "../finalize-references";
import {
  getParamGroupSources,
  type KnownTagExtra,
  type ParamGroupSources,
  someCallPasses,
} from "../known-tag";
import {
  every,
  forEach,
  type Opt,
  reduce,
  reduceWhile,
  some,
  type SortedOpt,
} from "../optional";
import {
  getSourcesForDerived,
  getSourcesForReferencedBindings,
  isGuardedReason,
  mapBodyParams,
} from "../reasons";
import {
  getCanonicalExpr,
  getGlobalReads,
  getNameRead,
  getReferencedBindingsInFunction,
  getReferencedBindings,
  hasResumableAssignment,
  isReferencedExtra,
  type Read,
  type ReferencedExtra,
  isInitialValue,
} from "../references";
import { allocateRegistrationId } from "../resume-ids";
import { getScopeAccessor } from "../scope-accessor";
import {
  ensureCallerGroups,
  ensureCallerParamGroups,
  ensureReasonGroups,
  getEnclosing,
  getRendererReason,
  isCallerParam,
  isCatchError,
  isContentRender,
  isContentSection,
  isDynamicClosure,
  isKnownChild,
  isOnlyCalled,
  isOptionalBranch,
  isSameOrAncestorSection,
  type Section,
} from "../sections";
import { shipsContentShell } from "../shell";
import { shipsClosureScopes } from "../signals";
import { findSlot, type Slot, SlotKind } from "../slots";
import {
  getBranchExprReasonUntil,
  isNamedBy,
  landsRetained,
  someContentRead,
  someExprRead,
  someReachedRead,
} from "../solve-reasons";
import {
  createSources,
  hasCallerParamSource,
  hasParamOrGlobalSource,
  isCoveredParam,
  mergeSources,
  type Sources,
  sourcesUtil,
  withSources,
} from "../sources";
import { hasScopeOffset } from "../structure";
import { isDynamicTagExtra } from "../tag-name-type";
import { getWriteReason, isEverWritten } from "../write-guard";
import {
  getClientRendersParams,
  getStateInitialValueSources,
  getFillSources,
  getReturnedContent,
  getReadSources,
  isFilledHole,
} from "./decisions";
import {
  patchFillsSection,
  hasStructuralParam,
  isKnownChildNode,
  isStatefulStructure,
  getParamSelectedRendererReason,
  getParamSelectedStructure,
  calleeKeepsInput,
  isPassedStateByEveryCall,
  isStatefulRead,
  derivesRenderedContent,
} from "./structure";

// A value's fill, derived afresh each solve pass and once per output: how a patch
// fills or writes it.
interface PatchFill {
  /** A `<let>` a patch fills. */
  fill?: boolean;
  effectRead?: boolean;
  /** A function client code reads, or a flush seeds, references it. */
  fnReference?: boolean;
  writeReads?: boolean;
  ownRegistration?: boolean;
}

const UNREAD: PatchFill = {};

export const getPatchFill = createPassMemo(computePatchFill, UNREAD);

// Whether a patch writes the value (content's once its shell ships), derived afresh
// each solve pass.
export const getPatchWrite = createPassMemo(
  (binding: Binding): boolean =>
    isPatchWritten(binding) && leavesReadUnfilled(binding),
  false,
);

function computePatchFill(binding: Binding): PatchFill {
  const fill = canPatchFill(binding);
  const effectRead = hasEffectReads(binding);
  const fnReference = hasFnReference(binding);
  return {
    fill,
    effectRead,
    fnReference,
    // A canonical root server value a patch fills (`$global` readers re-read the re-shipped
    // bag), read by effects, function references, reads needing its fill or a write's render.
    writeReads:
      binding.canonical === binding &&
      hasParamOrGlobalSource(binding.sources) &&
      !binding.sources!.state &&
      (binding.type === BindingType.param ||
        binding.type === BindingType.derived) &&
      (effectRead ||
        fnReference ||
        (isGuardedReason(binding.sources) &&
          getFillReadKind(binding).kind !== undefined) ||
        writesForIntersectionRender(binding)),
    // Only the patch's key reaches the declaration: a `<let>` no shipped code assigns.
    ownRegistration: fill && !hasResumableAssignment(binding),
  };
}

// A client read the patch leaves unfilled: always, or under structure a caller
// group updates from the client.
function leavesReadUnfilled(binding: Binding) {
  const structure = getUnfilledSubscribedSources(binding);
  return (
    structure === false ||
    some(structure, hasCallerParamSource, binding.section)
  );
}

// A filled value effects, function references or an intersection a write's render reads,
// in a section a flush reaches.
function isPatchWritten(binding: Binding) {
  return (
    !!getPatchFill(binding).writeReads && patchFillsSection(binding.section)
  );
}

// Every member of a wide intersection asks for the same union.
const getIntersectionSources = createOutputMemo<
  Intersection,
  Sources | undefined
>(getSourcesForReferencedBindings, undefined);

function getReferencedSources(refs: ReferencedBindings) {
  return Array.isArray(refs) && refs.length > 2
    ? getIntersectionSources(refs)
    : getSourcesForReferencedBindings(refs);
}

// A patch asks the sources of what it writes: each value it fills or writes, each
// intersection it runs and each expression a node renders.
export function ensurePatchReasonGroups(
  section: Section,
  intersections: Intersection[] | undefined,
) {
  forEach(section.bindings, ensureBindingGroups);
  // Created intersections run by group, and a page ships a patch-filled intersection's
  // members by it.
  if (intersections)
    for (const intersection of intersections) {
      ensureCallerParamGroups(getReferencedSources(intersection));
      // The writer may guard an intersection's render by each param's caller group, and only
      // translate knows which renders a write runs, so every param here gets its group.
      for (const member of intersection) {
        if (isOwnCallerParam(member, section)) {
          ensureCallerParamGroups(member.sources);
        }
      }
    }
  for (const slot of section.slots) ensureSlotGroups(slot);
  // An `<await>` asks where its promise updates from, as a write of it
  // (`getExprRootGroupArgs`): the client settles one with its bit.
  if (section.branch?.kind === "await") {
    ensureExprWriteGroups(section.branchExpr!);
  }
  // A scope subscribes to a closure, and resumes that subscriber, by its reads' sources.
  forEach(section.referencedClosures, ensureClosureGroups, section);
  if (section.knownTags)
    for (const tagExtra of section.knownTags) {
      const { childScopeBinding } = tagExtra;
      // A known tag var's wiring guard asks whether the client holds the child's
      // scope, by its ref's own reason (a patch keys the ref, so writes it always).
      if (hasScopeOffset(childScopeBinding)) {
        ensureReasonGroups(section, findSlot(childScopeBinding)?.reason);
      }
      // The call's mask composes each child group from what its value reads, a
      // function's references included.
      const groups = getParamGroupSources(tagExtra);
      if (groups)
        for (const { sources, params } of groups) {
          // A returned shell composes its mask with the caller's parameters.
          if (getReturnedContent(sources, params))
            ensureCallerGroups(sources?.param);
          else ensureCallerParamGroups(sources);
        }
    }
}

function ensureClosureGroups(closure: Binding, section: Section) {
  if (shipsClosureScopes(closure)) {
    ensureCallerParamGroups(getClosureReadSources(closure, section));
  }
  // A write re-running it gates on the structure callers select around it.
  if (
    runsClosureByWrite(closure, section) ||
    runsSubscribersByWrite(closure, section)
  ) {
    getCallerSelectedStructure(closure, section)?.forEach(
      ensureCallerParamGroups,
    );
  }
}

// A patch writes what a node renders or a branch expression picks; handlers
// are attached, and a known child's inputs are its own params.
function ensureSlotGroups(slot: Slot) {
  if (
    slot.kind === SlotKind.BranchExpr ||
    (slot.kind === SlotKind.Value &&
      slot.owner.type === BindingType.dom &&
      !isKnownChildNode(slot.owner))
  ) {
    forEach(slot.reasonExprs, ensureExprWriteGroups);
  }
  // A page writes a value a patch fills (and its closure set) only where a client
  // source leaves a read unfilled, by its param-selected structure's groups.
  if (
    (slot.kind === SlotKind.Value || slot.kind === SlotKind.ClosureScopes) &&
    slot.owner.type !== BindingType.dom &&
    isGuardedReason(slot.reason)
  ) {
    forEach(
      (slot.kind === SlotKind.Value
        ? getUnfilledReadSources
        : getUnfilledSubscribedSources)(slot.owner) || undefined,
      ensureCallerParamGroups,
    );
  }
}

function ensureBindingGroups(binding: Binding) {
  if (getPatchFill(binding).writeReads && patchFillsScope(binding.section)) {
    ensureCallerParamGroups(binding.sources);
  }
  // A created scope's `<let>` seeds by what its initial value reads.
  ensureCallerParamGroups(getStateInitialValueSources(binding));
  // A dynamic tag's name asks whether the client renders what it reads alone
  // (`_client_renders`), as one with the tag's inputs.
  if (binding.reads) {
    for (const read of binding.reads.keys()) {
      if (isDynamicTagExtra(read)) {
        ensureCallerGroups(getClientRendersParams(getReadSources(read)));
      }
    }
  }
}

function ensureExprWriteGroups(expr: t.NodeExtra) {
  if (!expr.consumed) ensureCallerParamGroups(getFillSources(expr));
}

// Content around `section` (below `upTo`) a flush can't reach by data alone: there its
// closures subscribe, and the server reports each instance the client renders.
function inClientRenderedContent(section: Section, upTo?: Section) {
  for (
    let cur = section;
    cur !== upTo && getEnclosing(cur).inContentSection;
    cur = cur.parent!
  ) {
    if (isContentSection(cur) && !reachedByData(cur)) return true;
  }
  return false;
}

// Content a flush reaches by data: nothing reads its renderer but params that select it,
// no state passes it, and no call the client renders whatever callers pass holds it.
const reachedByData = createPassMemo(
  (section: Section): boolean =>
    (!getRendererReason(section) ||
      !!getParamSelectedRendererReason(section)) &&
    !(section.derives && getSourcesForDerived(section.derives)?.state) &&
    !some(section.renderedBy, isClientRenderedCall),
  true,
);

function isClientRenderedCall(call: KnownTagExtra) {
  return clientMayRenderInAnyCall(call.childScopeBinding.section);
}

// A `<let>` a patch fills: where a server value keeps reaching it (a controlled `<let>`'s
// value, unless it reads client state, which makes it the client's); a created scope's
// arrives as resume values.
function canPatchFill(binding: Binding) {
  return (
    !!binding.sources?.state &&
    binding.canonical === binding &&
    patchFillsScope(binding.section) &&
    (findSlot(binding, SlotKind.ChangeHandler)
      ? !binding.initialValueSources?.state
      : // Its fill runs a `<let>`'s signal where plain keeps it and client code holds the value, or
        // takes it past the scope's renders and effects (a child, an intersection, an unfilled read).
        binding.type === BindingType.let &&
        patchCreatesOrComposes(binding.section) &&
        // Only from `<let>`s created with it: the page holds any other's value.
        binding.readsInitialValues &&
        !initialValueRunsFromFills(binding) &&
        (!!getWriteReason(binding) ||
          readsPastRenders(binding) ||
          initialValueQueuesEffect(binding) ||
          reachesUnfilledRead(binding))) &&
    bindingUtil.has(binding.sources.state, binding)
  );
}

// A caller's client render of the initial value runs the `<let>`'s signal and the effects
// it queues in its scope: filled, it runs in every created scope, whose shell then mounts none.
function initialValueQueuesEffect(binding: Binding) {
  return (
    hasTagCallerParamAt(binding.initialValueSources, binding.section) &&
    // An effect in its scope whose signal its value reaches.
    someReachedRead(
      binding,
      true,
      (read) =>
        read.section === binding.section &&
        readsValuesOnResume(read) &&
        bindingUtil.has(
          getReferencedSources(getReferencedBindings(read))?.state,
          binding,
        ),
    )
  );
}

// A `<let>` whose initial value reads `<let>`s that are filled or read filled ones:
// their fills compute it on the client, so it takes none.
function initialValueRunsFromFills(binding: Binding): boolean {
  const sources = binding.initialValueSources;
  return !!sources?.state && every(sources.state, isFilledOrReadsState);
}

function isFilledOrReadsState(state: Binding) {
  return !!state.initialValueSources?.state || canPatchFill(state);
}

// A `<let>` whose initial value client code computes where a patch creates its scope:
// it reads a `<let>` not created with it, or a patch fills it or state it reads.
export const fillsInitialValue = createPassMemo(
  (state: Binding): boolean =>
    !state.readsInitialValues ||
    canPatchFill(state) ||
    some(state.initialValueSources?.state, canPatchFill),
  false,
);

// A scope a flush writes into: a known child, attribute tag `<for>` content, or one
// it creates.
function patchFillsScope(section: Section) {
  return (
    (patchFillsSection(section) &&
      (isKnownChild(section) || !!section.localClosures)) ||
    patchCreates(section)
  );
}

// A value a created scope gets from no other channel (a resumed one reads it from the document),
// unlike fills, writes, a loop's sourced items and others' state; asked once ids allocate.
export const seedsCreatedScope = createOutputMemo((binding: Binding) => {
  const { section } = binding;
  return (
    binding.type !== BindingType.dom &&
    binding.type !== BindingType.constant &&
    patchCreatesOrComposes(section) &&
    (binding.localOf ? shipsContentShell(section) : patchFillsScope(section)) &&
    every(binding.sources?.state, isFirstState, section) &&
    // A branch's own params arrive with its structure, and a write needs no seed (a filled
    // `<let>` is no first state), but a function reads its values when the client calls it.
    ((!(isSectionParam(binding) && !binding.localOf && !seedsParam(binding)) &&
      !isPatchWritten(binding)) ||
      (!getPatchWrite(binding) && someDerivedRead(binding, isFnValue))) &&
    // A value a created setup's intersection derives takes no seed: one would leave
    // the intersection's first run unchanged, so what reads the value never runs.
    !derivesByCreatedSetup(binding)
  );
}, false);

// A function, which reads the values it derives from out of its scope as the client calls it.
function isFnValue(derived: Binding) {
  return someFnValueOf(derived.canonical, isFnRoot);
}

// A created scope's seed a flush writes, where plain writes it or its own reads reach an unfilled
// one; a registration it carries binds by what its own module imports.
export function writesSeed(binding: Binding) {
  return (
    seedsCreatedScope(binding) &&
    (isEverWritten(binding.section, getWriteReason(binding)) ||
      // Only a declared name (or `$global`, which the server has) reads a value, so each seed has
      // one; a part or rest arrives by its own seed or write, or its caller's render.
      someDirectAlias(binding, hasUnfilledRead) ||
      someDerivedRead(binding, isReachedFnSource))
  );
}

// Read in `section` past renders, effects, setup, name-only dynamic tags and (never
// assigned) control flow and call arguments: by a child, intersection or return.
function readsPastRenders(binding: Binding) {
  return someReachedRead(
    binding,
    true,
    (read) =>
      !(read.rendersValue || read.isEffect || read.nameOnly) &&
      !derivesInSection(read, binding.section),
  );
}

// An unfilled read reaches the value: one reads it or an alias, or calls a function built from
// it, which never travels as data (main's `_const` builds it from the `<let>`'s fill).
const reachesUnfilledRead = createPassMemo(
  (binding: Binding): boolean =>
    someValueAlias(binding, hasUnfilledRead) || buildsReachedFn(binding),
  false,
);

function hasUnfilledRead(binding: Binding) {
  return someBindingRead(binding, isUnfilledReadOf);
}

// A read client state makes client code run, other than computing a value of the binding's own
// section, whose own reads answer for it, unless a created setup computes it.
function isUnfilledReadOf(read: ReferencedExtra, binding: Binding) {
  return (
    !!getReadSources(read)?.state &&
    isUnfilledRead(read) &&
    (!derivesInSection(read, binding.section) ||
      some(getReferencedBindings(read), mayArriveWritten))
  );
}

// A member a created scope may take by its seed or a write, so its setup may run the
// intersection: one with a write reason, or one an unfilled read reaches.
function mayArriveWritten(member: Binding) {
  const root = member.canonical;
  return !!getWriteReason(root) || reachesUnfilledRead(root);
}

function derivesInSection(read: ReferencedExtra, section: Section) {
  return !!read.derives && every(read.derives, isInSection, section);
}

export function isInSection(binding: Binding, section: Section) {
  return binding.section === section;
}

// A read no patch fills: no hole it writes, nor a `<let>`'s initial value its fill sets.
function isUnfilledRead(read: ReferencedExtra) {
  return (
    !isFilledHole(read) &&
    !(isInitialValue(read) && every(read.derives, canPatchFill))
  );
}

// A function over client state an unfilled read reaches derives from the value, through
// the `<const>`s between; a `<let>` between holds its own.
const buildsReachedFn = createPassMemo((binding: Binding): boolean => {
  if (someDerivedRead(binding, isReachedFnSource)) return true;
  if (binding.propertyAliases) {
    for (const part of binding.propertyAliases.values()) {
      if (buildsReachedFn(part)) return true;
    }
  }
  return false;
}, false);

function isReachedFnSource(derived: Binding, read: ReferencedExtra) {
  return (
    !isInitialValue(read) &&
    !!derived.sources?.state &&
    (someFnValueOf(derived.canonical, isFnRoot)
      ? reachesUnfilledRead(derived)
      : buildsReachedFn(derived))
  );
}

// A function root: the function visitor gives each one it accepts a `name`.
function isFnRoot(expr: t.FunctionExtra) {
  return expr.name !== undefined;
}

// A `<let>` the created scope starts from its render's value, as a resumed
// one does: its own, with no server value reaching it or state its initial value reads.
function isFirstState(state: Binding, section: Section) {
  return (
    state.type === BindingType.let &&
    state.section === section &&
    !fillsInitialValue(state)
  );
}

// A value its expression's intersection (a call site's, for a known child's param)
// derives by its created setup, which every created or composed scope names.
function derivesByCreatedSetup(binding: Binding) {
  const { derivedFrom } = binding;
  if (
    !derivedFrom ||
    Array.isArray(derivedFrom) ||
    !isReferencedExtra(derivedFrom)
  ) {
    return false;
  }
  const intersection = getReferencedBindings(derivedFrom);
  return (
    Array.isArray(intersection) &&
    !!getIntersectionSetup(derivedFrom.section, intersection)
  );
}

// A param a created scope gets as a seed, as no structure brings it: a known child's, a branch's
// static one (a loop item, an `<await>` value), or a `@catch` error member read with a caller's or `$global`.
function seedsParam(binding: Binding) {
  const { section } = binding;
  return (
    isKnownChild(section) ||
    (!!section.branch && !binding.sources?.param) ||
    (isCatchError(binding) &&
      (hasCallerParamSource(getWriteReason(binding), section) ||
        someBindingRead(binding, getGlobalReads)))
  );
}

// What a binding's reads (and direct aliases') need of its fill.
interface FillReads {
  // The value (`true`), or only its write beside an intersection the patch writes (`false`).
  kind: boolean | undefined;
  // Whether deriving it needs its inputs.
  derivedNeeds: boolean;
}

// Re-asked through a recursive call, unread.
const getFillReadKind = createPassMemo(computeFillReadKind, {
  kind: undefined,
  derivedNeeds: false,
});

function computeFillReadKind(binding: Binding): FillReads {
  // A known child that is itself stateful structure renders every read from
  // what its calls pass, on the client.
  let kind: boolean | undefined =
    (isKnownChild(binding.section) && isStatefulStructure(binding.section)) ||
    undefined;
  let partNeeds = false;
  if (binding.propertyAliases) {
    for (const alias of binding.propertyAliases.values()) {
      partNeeds ||= getFillReadKind(alias).derivedNeeds;
    }
  }
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      // A property alias or rest fills on its own; a direct alias reads this.
      if (isDirectAlias(alias)) {
        kind = mergeKinds(kind, getFillReadKind(alias).kind);
      }
    }
  }
  if (binding.reads) {
    for (const [read] of binding.reads) {
      kind = mergeKinds(kind, getReadKind(binding, read));
    }
  }
  return { kind, derivedNeeds: derivesFromInputs(binding, kind, partNeeds) };
}

// The client derives a value no patch can fill from its sources, wherever its reads,
// effects and functions (or a part's) need it; one it writes, for functions and client callers.
function derivesFromInputs(
  binding: Binding,
  kind: boolean | undefined,
  partNeeds: boolean,
) {
  return (
    !canPatchFill(binding) &&
    (partNeeds ||
      hasFnReference(binding) ||
      // A value only intersections the patch writes call for rides its slot write.
      (!isServerSourced(binding) && (!!kind || hasEffectReads(binding))))
  );
}

// What one read needs of the binding's fill.
function getReadKind(
  binding: Binding,
  read: ReferencedExtra,
): boolean | undefined {
  // A spread's attributes still render; any other effect read outside
  // unpatched structure refreshes through the owner slot write.
  const effect = readsValuesOnResume(read);
  // A `<let>`'s initial value is read again only where the client creates its scope.
  if (isInitialValue(read)) {
    return isReadApart(binding, read, effect) || undefined;
  }
  const refs = getReferencedBindings(read);
  const written = Array.isArray(refs) && isFilledIntersection(refs);
  let ridesWrite = false;
  if (!effect) {
    const sources = getReferencedSources(refs);
    if (sources?.state || hasDerivedNeeds(read)) return true;
    const others = getOtherInputs(sources, binding);
    if (written) {
      // The patch renders the intersection where it runs on the client, which needs
      // a caller's value of this binding.
      ridesWrite =
        !!others && hasCallerParamSource(binding.sources, binding.section);
    } else if (
      // An intersection whose other members a caller may pass client state,
      // dispatched from this scope; an `<await>` value re-fires no promise.
      isKnownChild(binding.section) &&
      getExprBranch(read)?.kind !== "await" &&
      hasTagCallerParamAt(others, binding.section)
    ) {
      return true;
    }
    // An intersection with a param of a body outside the binding's is computed where
    // the body's calls pass it: on the client for state, else by their bits.
    const passed =
      receivesCallerParams(binding.section) &&
      getDefineCallSources(sources, binding.section);
    if (
      passed &&
      (passed.state || getOtherInputs(mergeSources(passed, sources), binding))
    ) {
      return true;
    }
  }
  // A filled intersection's read needs the binding wherever the intersection runs on the
  // client, whatever structure it sits in.
  if (written) return ridesWrite ? false : undefined;
  return isReadApart(binding, read, effect) || undefined;
}

// Whether client code may render the read apart from the patch: in structure below the binding's
// section that may update from the client, or in content it may retain. No section memo holds it.
function isReadApart(binding: Binding, read: ReferencedExtra, effect: boolean) {
  // A `<define>` body reads as if at each tag rendering its var.
  const readsAt = new Set([read.section]);
  for (const readAt of readsAt) {
    // No patch write reaches a skipped region: reads in stateful structure or
    // boundary content the client renders take owner fills.
    let readSection: Section | undefined = readAt;
    while (readSection && readSection !== binding.section) {
      if (
        isStatefulStructure(readSection) ||
        readSection.boundaryContent ||
        // An `<await>` in content the client retains takes its promise by the fill,
        // as the patch pairs no boundary there to carry its settlement.
        (!effect && !readSection.branch && mayRetainContent(readSection))
      ) {
        return true;
      }
      if (readSection.renderedBy) {
        forEach(readSection.renderedBy, (call) =>
          readsAt.add(call.childScopeBinding.section),
        );
        break;
      }
      readSection = readSection.parent;
    }
    // A hoisted read sits in no structure below the binding.
    if (effect || !isSameOrAncestorSection(binding.section, readAt)) continue;
    // What creates the read's section anew on the client (main's reason): a
    // caller's group there, or a `<define>` body's calls, leave it unfilled.
    const reason = getBranchExprReasonUntil(readAt, binding.section);
    // State here can only be a `<let>` keeping its initial value: it never re-creates it.
    const created = reason?.state
      ? withSources(reason, undefined, reason.param)
      : reason;
    const passed = getDefineCallSources(created, binding.section);
    if (
      passed?.state ||
      isCreatedByCaller(binding, created) ||
      isCreatedByCaller(binding, passed)
    ) {
      return true;
    }
  }
  return false;
}

// Whether a caller may pass client state for what creates the read's section, beside the binding.
function isCreatedByCaller(binding: Binding, sources: Sources | undefined) {
  const others = getOtherInputs(sources, binding);
  return (
    hasTagCallerParamAt(others, binding.section) &&
    !isCoveredParam(binding, others!.param)
  );
}

// A caller group already tells us when the client can change the closure.
// Without one, a client param in the same intersection can require a subscription.
export function getClosureReadSources(closure: Binding, section: Section) {
  let sources = closure.sources;
  if (closure.reads && !hasCallerParamSource(sources, section)) {
    for (const read of closure.reads.keys()) {
      if (read.section === section) {
        const params = bindingUtil.filter(
          getReadSources(read)?.param,
          (param) =>
            isCallerParam(param, section) &&
            !isSameOrAncestorSection(param.section, closure.section),
        );
        if (params) {
          sources = mergeSources(sources, createSources(undefined, params));
        }
      }
    }
  }
  return sources;
}

// Deriving one of the read's values needs it: an uncontrolled `<let>` derives once,
// as its scope renders, and a callee keeps its own copy of what a call passes.
function hasDerivedNeeds(read: ReferencedExtra) {
  return !isInitialValue(read) && some(read.derives, needsRead, read);
}

function needsRead(derived: Binding, read: ReferencedExtra) {
  return (
    derived.section.program === read.section.program &&
    getFillReadKind(derived).derivedNeeds
  );
}

function mergeKinds(a: boolean | undefined, b: boolean | undefined) {
  return a || b || (a ?? b);
}

// What the calls of `<define>` bodies outside `section` pass for their params among
// the sources, as `section` guards it.
function getDefineCallSources(sources: Sources | undefined, section: Section) {
  const params = bindingUtil.filter(
    sources?.param,
    (param) => !isSameOrAncestorSection(param.section, section),
  );
  return params && mapBodyParams(section, createSources(undefined, params));
}

// The params a read intersects (or the structure around it selects by) besides the
// binding's own that a write in its section gates on: a caller passes each.
function getOtherInputs(sources: Sources | undefined, binding: Binding) {
  const others = bindingUtil.difference(
    bindingUtil.filter(sources?.param, isCallerParam, binding.section),
    binding.sources?.param,
  );
  return others && createSources(undefined, others);
}

// Whether client code may retain the content: it renders it, a retained input takes it, or client
// state selects where its known tag renders it.
function mayRetainContent(content: Section) {
  const reason = getRendererReason(content);
  const tag = content.derives?.tag;
  return (
    // Read unconditionally (a `@catch` on a client error, say), it renders apart from any patch.
    (!!reason && !isGuardedReason(reason)) ||
    landsRetained(content) ||
    (!!tag?.knownExprs && !!getParamGroupSources(tag)?.some(selectsByState))
  );
}

function selectsByState({ params, sources }: ParamGroupSources) {
  return hasStructuralParam(params) && !!sources?.state;
}

// Content a known child renders only in its root, by a dynamic tag reading
// nothing else: it renders where its tag does, in its owner's patch context.
function rendersWithOwner(content: Section) {
  const { derives } = content;
  return (
    !!derives?.tag.knownExprs &&
    !isStatefulStructure(content) &&
    !someContentRead(content, rendersApart)
  );
}

// A read rendering the content in structure or beside other inputs, or using
// it any other way than passing it on.
function rendersApart(read: ReferencedExtra) {
  return isContentRender(read)
    ? !!read.section.parent ||
        Array.isArray(getReferencedBindings(read.merged || read))
    : !read.derives;
}

// The branch of the control flow tag whose expression the read is.
function getExprBranch(read: ReferencedExtra) {
  return read.section.children.find(
    (child) => child.branchExpr === read && child.branch,
  )?.branch;
}

// An effect read of a written value re-runs by register id when a patch
// changes what it saw.
function hasEffectReads(binding: Binding) {
  return someDirectAlias(binding, someBindingRead, readsValuesOnResume);
}

// Whether a patch re-runs an effect that reads `binding` (its fill root).
export function runsEffectOnPatch(binding: Binding) {
  const root = binding.canonical;
  return (
    !!getPatchFill(root).effectRead &&
    getPatchWrite(root) &&
    !derivesOnlyCatchErrors(root.sources!)
  );
}

// Each error mounts a new catch, so its error needs no later writes.
function derivesOnlyCatchErrors(sources: Sources) {
  return !sources.global && every(sources.param, isCatchError);
}

// A value a patch may fill, as a `^` per owner up from `section` to its own (what the
// runtime's `readChanged` reads); client state and constants it never fills.
export function getWriteHop(section: Section, binding: Binding) {
  if (hasParamOrGlobalSource(binding.sources)) {
    return (
      "^".repeat(section.depth - binding.section.depth) +
      getScopeAccessor(binding)
    );
  }
}

// An effect its entry re-runs on every member a patch fills: one it writes, or
// one it fills (whose fill marks its change), with no client state among them.
function runsByEntry(refs: ReferencedBindings) {
  return !!refs && every(refs, runsEffectOnPatch);
}

// An intersection its scope renders by id once a write marks the member: client state over
// a bound function with filled references, or a written caller-fed row param beside caller state.
function rendersIntersectionByWrite(
  member: Binding,
  intersection: Intersection,
) {
  if (!isGuardedReason(member.sources)) return false;
  const sources = getReferencedSources(intersection);
  // One the client runs beside a server value: with client state, where its group mixes,
  // where another member a caller may pass client state, or not deriving only what the patch writes.
  return (
    !!sources?.state ||
    isFilledIntersection(intersection) ||
    some(sources?.param, isOtherClientStateParam, member) ||
    someBindingRead(
      member,
      (read) =>
        getReferencedBindings(read) === intersection &&
        patchFillsSection(read.section) &&
        !leavesReadToPatch(read) &&
        !(read.derives && every(read.derives, isServerSourced)),
    )
  );
}

// A known child's param besides the member's own, also one of a `<define>` body below it,
// that a call may pass client state.
function isOtherClientStateParam(param: ParamBinding, member: Binding) {
  return (
    isCallerParam(param) &&
    !bindingUtil.has(member.sources!.param, param) &&
    mayPassClientState(param)
  );
}

// A member such an intersection reads, which the patch writes for the intersection's render.
const writesForIntersectionRender = createPassMemo(
  (binding: Binding) =>
    someDirectAlias(binding, someBindingRead, rendersByWriteRead),
  false,
);

function rendersByWriteRead(read: ReferencedExtra, binding: Binding) {
  const intersection = getReferencedBindings(read);
  return (
    Array.isArray(intersection) &&
    rendersIntersectionByWrite(binding, intersection)
  );
}

// Structure the client may render: content, unpatched structure, or
// param-selected structure a caller may hand the client.
function clientMayRender(section: Section) {
  return (
    clientMayRenderInAnyCall(section) ||
    !!getParamSelectedStructure(section)?.some((sources) =>
      hasTagCallerParamAt(sources, section),
    )
  );
}

// Content a flush can't reach by data (below `upTo`), or unpatched structure: no
// caller's params decide.
function clientMayRenderInAnyCall(section: Section, upTo?: Section) {
  return inClientRenderedContent(section, upTo) || !patchFillsSection(section);
}

// The filled references a function's body reads (its closure values), as hops from its section: the
// reads its `_filled_id` names, and all of them a patch sends. One reading client state is the
// client's.
export function getFnReads(fn: t.FunctionExtra) {
  const references = getFilledReferences(fn);
  let reads = "";
  if (references) {
    const inBody = getReferencedBindingsInFunction(fn);
    for (const reference of references) {
      if (someDirectAlias(reference, isReadIn, inBody)) {
        reads += (reads && " ") + getWriteHop(fn.section!, reference);
      }
    }
  }
  return reads;
}

function isReadIn(binding: Binding, reads: ReferencedBindings) {
  return bindingUtil.has(reads, binding);
}

// A function's filled references: its canonical dependencies (main's: its expression root's
// referenced bindings), none where one is client state or no bind makes it anew. A patch sends
// those its body reads (`getFnReads`); the rest only decide that it binds the function.
export const getFilledReferences = createOutputMemo(
  (fn: t.FunctionExtra): Set<Binding> | undefined => {
    if (!fn.referencesScope || fn.referencedLocalBindingsInFunction) return;
    const exprRoot = getCanonicalExpr(fn.exprRoot || fn);
    if (isInitialValue(exprRoot)) return;
    const references = reduceWhile(
      getReferencedBindings(exprRoot),
      addFilledReference,
      new Set<Binding>(),
    );
    return references?.size ? references : undefined;
  },
  undefined,
);

function addFilledReference(references: Set<Binding>, ref: Binding) {
  const reference = ref.canonical;
  if (reference.sources?.state) return;
  if (hasParamOrGlobalSource(reference.sources)) references.add(reference);
  return references;
}

// A function a value the expressions may evaluate to passes `test`, following each
// value to what it derives from in this template.
export function someFnValue(
  exprs: Opt<t.NodeExtra>,
  test: (expr: t.NodeExtra) => boolean,
  seen = new Set<Binding>(),
): boolean {
  return some(
    exprs,
    (expr) =>
      test(expr) ||
      some(getReferencedBindings(expr), (ref) =>
        someFnValueOf(getAliasRoot(ref), test, seen),
      ),
  );
}

function someFnValueOf(
  binding: Binding,
  test: (expr: t.NodeExtra) => boolean,
  seen = new Set<Binding>(),
): boolean {
  if (seen.has(binding)) return false;
  seen.add(binding);
  return someFnValue(binding.derivedFrom || undefined, test, seen);
}

// Referenced inside a function client code reads (registering it): its reads
// reach the live scope at any later invocation, so a patch keeps it current.
function hasFnReference(binding: Binding) {
  return someDirectAlias(binding, someReadOf, isRegisteredFnRead);
}

function isRegisteredFnRead(read: Read) {
  return !!read.fnRoot?.reason;
}

// How a scope runs what nothing it receives renders: a closure's value, or a
// intersection some members of which arrive seeded or not at all.
export interface CreatedSetup {
  id: string;
  // Its setup runs on every created scope, or where the client contributes the
  // group (`mixed`: a render on any scope).
  setup: "always" | "client" | "mixed" | undefined;
  // It subscribes the closure where no patch fills it: resuming, or rendering at once
  // where the client contributes it (`client`) or wherever an `<await>` settles from it.
  subscribe: "resume" | "client" | "render" | undefined;
}

// The intersections the section's signals render, once ids allocate: one with a constant member
// records a read's constants, and one with a `$global` key only numbers a `$global` read's render id.
const getRenderedIntersections = createOutputMemo((section: Section) => {
  const intersections: Intersection[] = [];
  for (const intersection of section.intersections!.keys()) {
    if (!some(intersection, isUnrendered)) {
      intersections.push(intersection);
    }
  }
  return intersections;
}, []);

function isUnrendered(member: Binding) {
  return (
    member.type === BindingType.constant || member.type === BindingType.global
  );
}

const NO_SETUP = new Map<never, never>();

// Each section's closure setups, from the fills of the moment.
const getClosureSetups = createPassMemo(computeClosureSetups, NO_SETUP);

// The intersection an effect is, where its created setup renders it on any scope (`mixed`),
// which may run the effect in its entry's place.
export function getMixedSetupIntersection(
  intersection: Intersection,
  setup: CreatedSetup | undefined,
) {
  return setup?.setup === "mixed" ? intersection : undefined;
}

function computeClosureSetups(
  section: Section,
): Map<Binding, CreatedSetup["setup"]> {
  const setups = new Map<Binding, CreatedSetup["setup"]>();
  forEach(section.referencedClosures, (closure) => {
    const setup = getClosureSetup(section, closure);
    if (setup) setups.set(closure, setup);
  });
  return setups.size ? setups : NO_SETUP;
}

export function computeCreatedSetup(section: Section) {
  if (!section.referencedClosures && !section.intersections!.size)
    return NO_SETUP;

  const intersectionSetups = new Map<Intersection, CreatedSetup["setup"]>();
  // A closure read here only by intersections every created scope sets up needs no setup
  // of its own, unless it subscribes by it.
  const intersectionClosures = new Set<Binding>();
  for (const intersection of getRenderedIntersections(section)) {
    const setup = getIntersectionSetup(section, intersection);
    if (
      setup &&
      !(setup === "mixed" && isRenderedByMembers(section, intersection))
    ) {
      intersectionSetups.set(intersection, setup);
      if (setup === "always") {
        for (const member of intersection) intersectionClosures.add(member);
      }
    }
  }
  const setups = new Map<Binding | Intersection, CreatedSetup>();
  forEach(section.referencedClosures, (closure) => {
    const setup = getClosureSetups(section).get(closure);
    const subscribe = getClosureSubscribe(section, closure, setup);
    const named =
      (setup || subscribe) &&
      (setup === "mixed" ||
        isDynamicClosure(section, closure) ||
        !intersectionClosures.has(closure) ||
        someReadIn(closure, section, (read) => {
          const intersection = getReferencedBindings(read);
          return (
            !Array.isArray(intersection) ||
            intersectionSetups.get(intersection) !== "always"
          );
        })) &&
      getNamedSetup(section, closure, setup, subscribe);
    if (named) setups.set(closure, named);
  });
  for (const [intersection, setup] of intersectionSetups) {
    const named = getNamedSetup(section, intersection, setup);
    if (named) setups.set(intersection, named);
  }
  return setups.size ? setups : NO_SETUP;
}

// Where every call passes each member from a `<let>`, the members' signals render the intersection
// on every instance, created or not, so it needs no setup render of its own.
function isRenderedByMembers(section: Section, intersection: Intersection) {
  const members = getCallerGroupMembers(section, intersection);
  if (!members) return false;
  for (const member of members) {
    if (!isPassedStateByEveryCall(member.sources)) return false;
  }
  return true;
}

// The part of a setup the server names: what every created scope does, by its
// shell or a composing scope's setup, else what a flush writes.
function getNamedSetup(
  section: Section,
  ref: Binding | Intersection,
  setup: CreatedSetup["setup"],
  subscribe?: CreatedSetup["subscribe"],
): CreatedSetup | undefined {
  // A created scope's shell names its setup, a client contribution's included, and
  // a patch a mixed one's render on any scope.
  if (!patchCreatesOrComposes(section)) {
    if (setup !== "mixed") return;
    subscribe = undefined;
  }
  // A dynamic closure shares the registration used by resume or a write.
  const id =
    !Array.isArray(ref) && isDynamicClosure(section, ref)
      ? (section.subscribeIds?.get(ref) ??
        allocateRegistrationId("subscribe", ref))
      : allocateRegistrationId("setup", ref);
  return { id, setup, subscribe };
}

// An intersection's created setup: a state one's unless it computes each member from state (only
// where the client sets its states, if the patch seeds its reads); caller params' where passed.
function getIntersectionSetup(
  section: Section,
  intersection: Intersection,
): CreatedSetup["setup"] {
  if (section.intersections!.get(intersection)!.source) return;
  if (some(intersection, rendersIntersectionByWrite, intersection)) {
    return "mixed";
  }
  const sources = getReferencedSources(intersection);
  if (sources?.state) {
    if (
      every(intersection, isComputedFromState, section) ||
      !patchCreatesOrComposes(section)
    ) {
      return;
    }
    return getStateSetup(section, intersection);
  }
  if (!hasTagCallerParamAt(sources, section)) return;
  return "client";
}

// Client state renders, and subscribes, by its own setup; where the patch seeds its
// reads, only where a caller sets its initial values.
function getStateSetup(
  section: Section,
  ref: Binding | Intersection,
): CreatedSetup["setup"] {
  if (!seedsReads(section, ref)) return "always";
  if (hasTagCallerParamAt(getSetupSources(ref), section)) return "client";
}

// The sources a client contributes a setup by: client state's initial values,
// as a created scope seeds what it computes from them.
export function getSetupSources(ref: Binding | Intersection) {
  const sources = getReferencedSources(ref);
  return sources?.state ? getStateInitialValueSources(sources.state) : sources;
}

// Client state only holes a patch writes and initial values of `<let>`s it fills read
// in the section, through its aliases too: a created scope takes those from the patch.
function seedsReads(section: Section, ref: Binding | Intersection) {
  const intersection = Array.isArray(ref);
  return !someValueAlias(intersection ? ref[0] : ref, (alias) =>
    someReadIn(
      alias,
      section,
      (read) =>
        (!intersection || getReferencedBindings(read) === ref) &&
        isUnfilledRead(read),
    ),
  );
}

// A created scope computes the member from state: by the state's own setup or fill, never a
// seed a flush writes; a `<let>` of the section by its fill.
function isComputedFromState(member: Binding, section: Section) {
  const root = member.canonical;
  return (
    (root.sources?.state && !writesSeed(root)) ||
    (root.section === section && !!getPatchFill(root).fill)
  );
}

// The members that reach a created scope by client code where a caller passes a `<let>`: its params
// and the closures its setup computes; none if another member is a server value.
export function getCallerGroupMembers(
  section: Section,
  intersection: Intersection,
) {
  let members: Binding[] | undefined;
  for (const member of intersection) {
    if (isOwnCallerParam(member, section)) {
      (members ||= []).push(member);
    } else if (!isComputedFromState(member, section)) {
      if (
        !setupFromClient(section, member, getClosureSetups(section).get(member))
      ) {
        return;
      }
      (members ||= []).push(member);
    }
  }
  return members;
}

// A known child's own param, which its caller passes.
function isOwnCallerParam(member: Binding, section: Section) {
  return (
    member.sources?.param === member &&
    member.section === section &&
    isKnownChild(section)
  );
}

// A section its caller passes params: a known child's calls, or the flush for
// content it creates from its shell, whose tag's entry passes it no input.
function receivesCallerParams(section: Section) {
  return isKnownChild(section) || shipsContentShell(section);
}

// `isCallerParam` for what a created scope receives: shell content's params
// too, which a flush fills without the caller bits the other callers gate on.
function isReceivedParamAt(param: Binding, section: Section) {
  return (
    receivesCallerParams(param.section) &&
    isSameOrAncestorSection(param.section, section)
  );
}

function getClosureSetup(
  section: Section,
  closure: Binding,
): CreatedSetup["setup"] {
  if (closure.sources?.state) return getStateSetup(section, closure);
  if (isGuardedReason(closure.sources) && clientMayRender(section))
    return "mixed";
  if (isClientRenderedClosure(closure, section)) return "client";
}

// A caller's other closures render where the client contributes them; an intersection
// of them sets itself up.
function isClientRenderedClosure(closure: Binding, section: Section) {
  return (
    hasTagCallerParamAt(closure.sources, section) &&
    someReadIn(closure, section, isLoneRead)
  );
}

// A created scope's closure sets up from the value a caller's client contributes,
// a mixed one's too where the server's own value renders it otherwise.
export function setupFromClient(
  section: Section,
  closure: Binding,
  setup: CreatedSetup["setup"],
) {
  return (
    setup === "client" ||
    (setup === "mixed" && isClientRenderedClosure(closure, section))
  );
}

// A dynamic closure of `$global` or a caller's other params subscribes, per instance where no
// patch fills it.
function getClosureSubscribe(
  section: Section,
  closure: Binding,
  setup: CreatedSetup["setup"],
): CreatedSetup["subscribe"] {
  if (
    setup !== "always" &&
    isDynamicClosure(section, closure) &&
    (closure.sources?.global ||
      some(closure.sources?.param, isReceivedParamAt, section)) &&
    // Content a flush reaches by data takes every value from its entries, but
    // for the intersections with client state it computes itself.
    !(
      getEnclosing(section).inContentSection &&
      !inClientRenderedContent(section) &&
      !getRenderedIntersections(section).some((intersection) =>
        bindingUtil.has(intersection, closure),
      )
    )
  ) {
    // Rendered at once where an `<await>` here takes its promise from it.
    return section.children.some(
      (body) =>
        body.branch?.kind === "await" &&
        some(
          getReferencedBindings(body.branchExpr!),
          (ref) => ref.canonical === closure,
        ),
    )
      ? "render"
      : setupFromClient(section, closure, setup)
        ? "client"
        : "resume";
  }
}

// The sources take a param a calling tag may pass client state: a template's, or
// a `<define>` body's.
export function hasTagCallerParamAt(
  sources: Sources | undefined,
  section: Section,
) {
  return some(
    sources?.param,
    (param) => isCallerParam(param, section) && mayPassClientState(param),
  );
}

// A `<define>` body's calls are known: one passes a param client state where
// it passes state or such a param of its own (sources settle before solve).
const mayPassClientState = createOutputMemo(
  (param: ParamBinding): boolean =>
    !param.section.parent ||
    someCallPasses(param.section, param, passesClientState),
  false,
);

function passesClientState(passed: Sources | undefined) {
  return !!passed?.state || some(passed?.param, mayPassClientState);
}

// An intersection of params, one a caller passes, whose reads the patch leaves to holes
// and effect entries: where its group mixes, a member's fill or the render re-runs it.
export const isFilledIntersection = createPassMemo(
  (intersection: Intersection) => {
    const sources = getReferencedSources(intersection);
    if (!Array.isArray(sources?.param)) return false;
    let section: Section | undefined;
    if (intersection[0].reads) {
      for (const read of intersection[0].reads.keys()) {
        if (getReferencedBindings(read) === intersection) {
          if (!leavesReadToPatch(read)) return false;
          section = read.section;
        }
      }
    }
    // Every caller asks for an intersection a read references, which sets `section`.
    return (
      hasTagCallerParamAt(sources, section!) &&
      !(
        isPassedStateByEveryCall(sources, true) &&
        // A member another intersection reads keeps it written: its key would ship for both.
        every(intersection, isReadOnlyIn, intersection)
      )
    );
  },
  false,
);

// A read the patch leaves to the holes it writes, the effects its entries
// re-run and the calls whose callees keep their inputs, through derived values.
function leavesReadToPatch(read: ReferencedExtra): boolean {
  return !rendersAtSite(read) && !someExprRead(read, rendersDirectlyAtSite);
}

function isReadOnlyIn(member: Binding, intersection: Intersection) {
  return !someBindingRead(member, (read) => {
    const refs = getReferencedBindings(read);
    return Array.isArray(refs) && refs !== intersection;
  });
}

function rendersDirectlyAtSite(
  read: ReferencedExtra,
  _reader: Binding,
  pastCall: boolean,
) {
  return !pastCall && rendersAtSite(read);
}

// The client renders the read where it sits: it is no hole the patch fills nor a value
// resumed code reads, and it derives more than `derived` bindings and kept callee params.
function rendersAtSite(read: ReferencedExtra) {
  return (
    !isFilledHole(read) &&
    !(read.isEffect && runsByEntry(getReferencedBindings(read))) &&
    (!read.derives || !every(read.derives, isPassedOn, read))
  );
}

function isPassedOn(derived: Binding, read: ReferencedExtra) {
  return derived.section !== read.section && isKnownChild(derived.section)
    ? calleeKeepsInput(read.section, read)
    : derived.type === BindingType.derived;
}

// The caller params a `$global` signal reads unfilled: a changed key re-runs it
// only where they update from the client.
export function getUnfillableSources(refs: ReferencedBindings) {
  return getSourcesForReferencedBindings(
    bindingUtil.filter(refs, isUnfillablePatchRead),
  );
}

// Server-sourced reads a patch cannot keep current: param-sourced bindings
// a patch neither fills nor writes read stale after any patch render.
const isUnfillablePatchRead = createPassMemo((binding: Binding): boolean => {
  const { sources } = binding;
  return !!sources?.param && !sources.global && !patchRefreshes(binding);
}, false);

// A patch fills a known child's value (a fill or a write), and a local
// derivation when it fills every server source (the client derives it).
function patchRefreshes(binding: Binding): boolean {
  const root = binding.canonical;
  if (getPatchFill(root).fill || isPatchWritten(root)) return true;
  if (isKnownChild(root.section)) return false;
  // A param arrives with its section, unless its branch's expression gives it (a loop item, an
  // `<await>` value; an attribute tag loop's item is its own source): then its sources decide.
  if (
    isSectionParam(root) &&
    (!root.section.branchExpr || bindingUtil.has(root.sources?.param, root))
  ) {
    return true;
  }
  // Sources are params, which the checks above decide without recursing.
  return every(root.sources?.param, patchRefreshes);
}

// Whether a patch may create this content: its tag can diverge, a consumer
// renders it in creatable structure, or an enclosing branch or call is created.
export function patchMayCreate(section: Section) {
  return (
    // A `<define>` body its known calls alone render is composed by theirs.
    !isOnlyCalled(section) &&
    (patchMayCreateOwn(section) ||
      // Any caller may render a template's root in a created scope.
      (patchMayCreateEnclosing(section.parent!) ?? true))
  );
}

const patchMayCreateOwn = createPassMemo((section: Section): boolean => {
  // A branch body is created with its parent; `patchMayCreateEnclosing` answers
  // for an optional one.
  if (section.branch) return false;
  if (section.branchExpr) {
    // A dynamic tag body: the tag renders it whenever its branch expression changes.
    return !!getFillSources(section.branchExpr) && patchFillsSection(section);
  }
  // A known consumer decides by where it renders the content; an unknown
  // one may do anything.
  if (!section.derives) return true;
  return someContentRead(section, (read, reader) =>
    patchMayCreateAtRead(read, !isNamedBy(read, reader), section),
  );
}, false);

// A consumer rendering the content client-side creates it on the client, and a
// read passing it on within the template leaves it to the reads of what it derives.
function patchMayCreateAtRead(
  read: ReferencedExtra,
  asInput: boolean,
  content: Section,
) {
  const rendersContent = isContentRender(read);
  const inTemplate = read.section.program === content.program;
  return (
    !isStatefulRead(read) &&
    (rendersContent ||
      !read.derives ||
      some(
        read.derives,
        (derived) => derived.section.program !== read.section.program,
      )) &&
    // A dynamic tag or call a patch switches creates what it renders or hands a child to
    // render; a child's read creates what it picks or what its call site hands anew.
    ((inTemplate
      ? (rendersContent
          ? switchesContent(read, asInput)
          : !!getFillSources(read) && derivesRenderedContent(read)) &&
        patchFillsSection(read.section)
      : picksContent(read, asInput) || callSiteChanges(content)) ||
      // At a root the content's own sections answer: a callee's renders where its
      // call site does, and the content's own template's root is above them.
      (patchMayCreateEnclosing(read.section) ?? false))
  );
}

// A call a patch renders handing the content anew as server values change: an
// attribute tag under `<if>` or `<for>`, or one whose attributes read them.
function callSiteChanges(content: Section) {
  const sources = getSourcesForDerived(content.derives!);
  return !!sources && !sources.state && patchFillsSection(content.parent!);
}

// A read that may switch the content it renders: its input, or by a name with
// sources (one with none renders the same content for its scope's life).
function switchesContent(read: ReferencedExtra, asInput: boolean) {
  const name = getNameRead(read);
  return !name || !!name.binding.sources || asInput;
}

// A read choosing what it renders or passes on, unless handed on as is: a
// dynamic tag's name (its renderer may render its input anywhere), else itself.
function picksContent(read: ReferencedExtra, asInput: boolean) {
  const name = getNameRead(read);
  const passed = name || read.read;
  return !passed || !isSectionParam(passed.binding) || (!!name && asInput);
}

// The read a dynamic tag's name renders unchanged by the tag: a param its caller
// hands, or a binding with no source, which never changes.
export function getRendererRead(extra: t.NodeExtra) {
  const name = getNameRead(extra);
  return name && (!name.binding.sources || isSectionParam(name.binding))
    ? name
    : undefined;
}

// The param a dynamic tag's renderer changes by, as its caller passes it.
export function getRendererCallerSources(extra: t.NodeExtra) {
  const name = getNameRead(extra);
  return name && isSectionParam(name.binding)
    ? name.binding.sources
    : undefined;
}

// Whether a patch may create the section or one around it, `undefined` at its template's
// root, which the caller decides.
function patchMayCreateEnclosing(section: Section): boolean | undefined {
  // A `@catch` or `@placeholder` a patch shows is created as a branch is.
  if (isOptionalBranch(section) || section.boundaryContent) {
    return patchFillsSection(section);
  }
  return section.parent
    ? patchMayCreateOwn(section) ||
        (section.renderedBy
          ? callMayCreate(section)
          : patchMayCreateEnclosing(section.parent))
    : undefined;
}

// A `<define>` body sits in the structure around each call rendering it, taking the strongest
// answer among them (yes, then `undefined` at a root, then no); reaching it again adds nothing.
const callMayCreate = createPassMemo(
  (body: Section) => reduce(body.renderedBy, mayCreateCall, false),
  false,
);

function mayCreateCall(created: boolean | undefined, call: KnownTagExtra) {
  if (created) return true;
  const atCall = patchMayCreateEnclosing(call.childScopeBinding.section);
  return atCall === false ? created : atCall;
}

// A section whose scopes a flush creates from its shell: a branch, `<await>` or
// `<try>` body, a `@catch`, or content a patch may create.
export function patchCreates(section: Section) {
  return (
    patchFillsSection(section) &&
    (!!section.branch ||
      section.boundaryContent === "catch" ||
      shipsContentShell(section))
  );
}

// A section whose scopes a flush creates, from its shell or composed into a
// created scope's.
export function patchCreatesOrComposes(section: Section): boolean {
  return patchCreates(section) || patchComposes(section);
}

// A known child a created scope's shell composes: a template, which any caller may
// render in a created scope, or a `<define>` body a created or composed scope calls.
export const patchComposes = createPassMemo(
  (section: Section) =>
    !section.parent || some(section.renderedBy, isCreatedOrComposedCall),
  false,
);

function isCreatedOrComposedCall(call: KnownTagExtra) {
  return patchCreatesOrComposes(call.childScopeBinding.section);
}

// A `<define>` body reading what its owner holds, called where a flush may
// create the call: its shell hop, or its patch link below its owner, names it.
export function namesBodyOwner(section: Section, body: Section) {
  return (
    body.readsOwner &&
    patchFillsSection(section) &&
    patchCreatesOrComposes(section)
  );
}

// A call below the body's owner whose patch link names that owner, which pairing cannot link.
export function linkNamesBodyOwner(section: Section, body: Section) {
  return section !== body.parent && namesBodyOwner(section, body);
}

// A script, or a handler reading it as it attaches, re-runs from the closure alone.
function isLoneRead(read: ReferencedExtra, binding: Binding) {
  return (
    !readsAtCall(read, binding) && !Array.isArray(getReferencedBindings(read))
  );
}

// A handler's lazy read: it reads the binding's slot only when invoked, and no read
// of it schedules the handler.
function readsAtCall(read: ReferencedExtra, binding: Binding) {
  return (
    readsValuesOnResume(read) &&
    binding.type !== BindingType.dom &&
    binding.type !== BindingType.global &&
    !bindingUtil.has(getReferencedBindings(read), binding) &&
    some(binding.reads!.get(read), isLazyHeldRead, read)
  );
}

// A read `isLazyRead` sorts as lazy: one resolving to the binding holding it, not to a
// constant above it.
function isLazyHeldRead(read: Read, expr: ReferencedExtra) {
  const isChangeHandlerRead = read.extra.assignmentTo === read.binding;
  return (
    !read.hoistSection &&
    (isChangeHandlerRead || read.extra.read!.binding === read.holder) &&
    isLazyRead(read, read.holder, isChangeHandlerRead, expr)
  );
}

// On a server source change: `false` unless a patch fills every client read,
// else the param-selected structure leaving one unfilled (a fill partner's).
export const getUnfilledReadSources = createPassMemo(
  (binding: Binding) => findUnfilledStructure(binding, true, false, new Set()),
  false,
);

// The same for a closure's subscribers: one in content or a created scope
// subscribes in its own render context, which its owner cannot test.
export const getUnfilledSubscribedSources = createPassMemo(
  (binding: Binding) => findUnfilledStructure(binding, false, false, new Set()),
  false,
);

// A read by its own template's `<return>`, whose caller that template cannot see. Any read in the
// returned expression counts: reads record their expression, not how it uses the value.
export function isTemplateReturn(extra: t.NodeExtra) {
  return extra === extra.section!.program.returnValueExpr;
}

// When every partner contributes the whole group, excluding any one
// member leaves the same sources. Aliases need the canonical binding check.
const sharesWriteGroup = createPassMemo(
  (refs: Intersection) => every(refs, usesWriteGroup),
  false,
);

function usesWriteGroup(binding: Binding) {
  return (
    binding === binding.canonical &&
    hasCallerParamSource(binding.sources) &&
    writesForIntersectionRender(binding)
  );
}

// `throughCreated` counts content and created scopes as reading the closure
// from their owner; `inFunction` marks a function reading the original value.
function findUnfilledStructure(
  binding: Binding,
  throughCreated: boolean,
  inFunction: boolean,
  seen: Set<Binding>,
): SortedOpt<Sources> | false {
  if (seen.has(binding)) return;
  seen.add(binding);
  let structure: SortedOpt<Sources>;
  if (binding.reads) {
    for (const [read, reads] of binding.reads) {
      // Resumed code and registered functions can read the slot after the patch.
      const readInFunction = inFunction || some(reads, isRegisteredFnRead);
      if (
        isResumedRead(read) ||
        // A page writes a derived value client code reads by itself; a function reads its own.
        ((!throughCreated || readInFunction) && derivesUnfilled(read)) ||
        ((read.retained || read.callSiteExprs || isTemplateReturn(read)) &&
          readInFunction)
      ) {
        return false;
      }
      const refs = getReferencedBindings(read);
      // A server value a patch writes reaches closures in structure the client may render.
      if (
        !throughCreated &&
        read.section !== binding.section &&
        isGuardedReason(binding.sources) &&
        clientMayRender(read.section)
      ) {
        if (
          !patchFillsSection(read.section) ||
          inClientRenderedContent(read.section, binding.section)
        ) {
          return false;
        }
        // Content may sit in structure a caller selects too.
        structure =
          getParamSelectedStructure(read.section)?.reduce(
            addSources,
            structure,
          ) ?? structure;
      }
      // Content renders client side wherever its tag puts it, and a created scope
      // may set the closure up from its owner, or its caller's.
      for (
        let section: Section | undefined = read.section;
        section && section !== binding.section;
        section = section.parent
      ) {
        const setup = getClosureSetups(section).get(binding);
        if (
          (!section.branch && !rendersWithOwner(section)) ||
          setup === "always"
        ) {
          if (!throughCreated) return false;
          structure = sourcesUtil.union(structure, getReferencedSources(refs));
          break;
        }
        // The owner keeps what a mixed one sets up from too; its write never reaches the client's.
        if (
          throughCreated
            ? setupFromClient(section, binding, setup)
            : setup === "client"
        ) {
          structure = sourcesUtil.union(structure, getReferencedSources(refs));
        }
      }
      if (Array.isArray(refs)) {
        const sources = getReferencedSources(refs);
        // One a member of which every call passes client state runs on the client.
        if (isPassedStateByEveryCall(sources, true)) {
          return false;
        }
        // An intersection of a closure a caller's client contributes sets itself up on a
        // created scope, reading the closure from its owner.
        if (
          read.section !== binding.section &&
          hasTagCallerParamAt(binding.sources, read.section)
        ) {
          structure = sourcesUtil.union(structure, sources);
        }
        if (refs.length > 2 && sharesWriteGroup(refs)) {
          structure = sourcesUtil.add(structure, sources!);
        } else {
          const filledHole = isFilledHole(read);
          for (const ref of refs) {
            const partner = ref.canonical;
            if (partner === binding) continue;
            const { fill } = getPatchFill(partner);
            // A partner's fill re-runs the intersection client side, unless the flush
            // fills the intersection's hole itself.
            if (fill && !filledHole) return false;
            // A caller param written for an intersection's render contributes the whole
            // group. Otherwise it re-runs the intersection only where the client calls it.
            if (hasCallerParamSource(partner.sources)) {
              structure = sourcesUtil.add(
                structure,
                (writesForIntersectionRender(partner)
                  ? sources
                  : partner.sources)!,
              );
            }
          }
        }
      }
      // A callee keeps its copy of what a call passes, an uncontrolled `<let>` its initial value, and a patch
      // fills a hole itself; a function in the last two still reads the slot, so the walk goes on from them.
      if (
        !read.callSiteExprs &&
        (readInFunction || !(isInitialValue(read) || isFilledHole(read))) &&
        some(read.derives, (derived) => {
          // A value a patch fills or writes reaches its readers so, but through a function.
          if (
            !readInFunction &&
            (getPatchFill(derived).fill || isPatchWritten(derived))
          ) {
            return false;
          }
          const more =
            derived.section.program === binding.section.program &&
            findUnfilledStructure(
              derived,
              throughCreated,
              readInFunction,
              seen,
            );
          if (more === false) return true;
          structure = sourcesUtil.union(structure, more);
          return false;
        })
      ) {
        return false;
      }
    }
  }
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      const more = findUnfilledStructure(
        alias,
        throughCreated,
        inFunction,
        seen,
      );
      if (more === false) return false;
      structure = sourcesUtil.union(structure, more);
    }
  }
  // It writes a part by itself too.
  if (binding.propertyAliases && !throughCreated) {
    for (const alias of binding.propertyAliases.values()) {
      const more = findUnfilledStructure(
        alias,
        throughCreated,
        inFunction,
        seen,
      );
      if (more === false) return false;
      structure = sourcesUtil.union(structure, more);
    }
  }
  return structure;
}

export function addSources(all: SortedOpt<Sources>, sources: Sources) {
  return sourcesUtil.add(all, sources);
}

// A read resumed code renders wherever its scope sits, or one no patch pairs, so no patch fills it.
export function isResumedRead(read: ReferencedExtra) {
  return (
    readsValuesOnResume(read) ||
    !!getReadSources(read)?.state ||
    !patchFillsSection(read.section)
  );
}

// A read deriving what no patch fills: one it writes, or a branch it renders, reaches readers.
function derivesUnfilled(read: ReferencedExtra) {
  return (
    hasDerivedNeeds(read) &&
    !isFilledHole(read) &&
    !every(read.derives, isPatchWritten)
  );
}

// Its group is the server's on every instance: guarded sources (a page's input,
// `$global`, a caller's params) no caller may pass client state, which the client never derives.
function isServerSourced(binding: Binding) {
  return (
    isGuardedReason(binding.sources) &&
    !hasTagCallerParamAt(binding.sources, binding.section)
  );
}

// Only a caller's params or `$global` change the value: the patch writes it and
// names its readers.
export function hasGuardedSources(binding: Binding) {
  return isGuardedReason(binding.sources);
}

// Subscribers of a server value's closure that its owner's entry runs by id, where a
// patch writes the value and the client may render them below its owner.
export function runsSubscribersByWrite(closure: Binding, section: Section) {
  if (
    !isDynamicClosure(section, closure) ||
    !getPatchWrite(closure.canonical)
  ) {
    return false;
  }
  return mayHandStructureToClient(closure, section);
}

// A closure over a slot a patch writes, in structure the client may render (a `mixed`
// setup): the write re-renders it there, where no entry of the flush reaches. One
// further down is its parent's to run, as a value signal runs only its children.
export function runsClosureByWrite(closure: Binding, section: Section) {
  return (
    section.parent === closure.section &&
    !isDynamicClosure(section, closure) &&
    getPatchWrite(closure.canonical) &&
    getClosureSetups(section).get(closure) === "mixed" &&
    mayHandStructureToClient(closure, section)
  );
}

// A call may hand the client the structure between a closure and its reader.
function mayHandStructureToClient(closure: Binding, section: Section) {
  const structure = getCallerSelectedStructure(closure, section);
  return (
    !structure ||
    structure.some((sources) => hasTagCallerParamAt(sources, section))
  );
}

// The param-selected structure between a closure and its reader that a call passing client state
// hands the client, by params besides the closure's own; none where it may render below it.
export function getCallerSelectedStructure(closure: Binding, section: Section) {
  if (clientMayRenderInAnyCall(section, closure.section)) return;
  const above = getParamSelectedStructure(closure.section);
  const structure: Sources[] = [];
  const selected = getParamSelectedStructure(section);
  if (selected)
    for (const sources of selected) {
      if (!above?.includes(sources)) {
        const passed = mapBodyParams(closure.section, sources);
        if (passed?.state) return;
        const others = getOtherInputs(passed, closure);
        if (others) structure.push(others);
      }
    }
  return structure;
}
