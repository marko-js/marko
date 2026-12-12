import { types as t } from "@marko/compiler";

import {
  type Binding,
  type Intersection,
  bindingUtil,
  getDeepestPropertyAlias,
  isOwnBinding,
  type ParamBinding,
  propertiesUtil,
  type ReferencedBindings,
} from "./bindings";
import { isTranslate } from "./get-compile-stage";
import {
  concat,
  forEach,
  fromIter,
  type Opt,
  type SortedOneMany,
  reduce,
} from "./optional";
import {
  isReferencedExtra,
  getCanonicalExpr,
  getGlobalReads,
  getReferencedBindings,
  getReferencedBindingsInFunction,
} from "./references";
import {
  forEachAncestorSection,
  isSameOrAncestorSection,
  type ParamReasonGroup,
  revisitCallers,
  type Section,
  StructureKind,
  type StructureOp,
} from "./sections";
import { ensureSectionSlot, ensureSlot, type Slot, SlotKind } from "./slots";
import {
  ALWAYS,
  globalSources,
  mergeSources,
  type Sources,
  sourcesUtil,
  withSources,
} from "./sources";
import { createAnalysisFlag, createOutputMap } from "./state";
import { getWriteReason } from "./write-guard";

// Alternatives any one of which leads to a read (a chain's branches, a
// section's dom nodes); a guard answers for the set.
export type Reasons = SortedOneMany<Sources>;

// The `Sources` whose changes lead client code to read something after resume;
// an `always` one is never guarded but still says what it reads.
export type Reason = Sources;

// The single point of assigning slot reasons, to aid in debugging. A merge
// adding nothing returns the reason it had.
export function addReason(slot: Slot, reason: undefined | false | Reason) {
  if (reason) {
    const newReason = mergeSources(slot.reason, reason);
    if (slot.reason !== newReason) {
      reasonsVersion++;
      slot.reason = newReason;
    }
  }
}

// A read by work a changed `$global` key re-runs.
export function addRerunReason(slot: Slot, reason: Reason) {
  if (reason.global) slot.globalRerun = true;
  addReason(slot, reason);
}

export function addAlwaysReason(binding: Binding) {
  addReason(ensureSlot(binding), ALWAYS);
}

export function addReasonExprs(slot: Slot, expr: Opt<t.NodeExtra>) {
  slot.reasonExprs = concat(slot.reasonExprs, expr);
}

export function addOwnerReason(
  from: Section,
  to: Section,
  reason: undefined | false | Reason,
) {
  if (reason) forEachAncestorSection(from, to, addOwnerSlotReason, reason);
}

// Client code reads `$global` from its object, never through an owner link.
function addOwnerSlotReason(section: Section, reason: Reason) {
  addRerunReason(ensureSectionSlot(section, SlotKind.Owner), reason);
}

// A reason as `section` guards it: a param of a `<define>` body it cannot
// guard by becomes what the body's calls pass, as if they were inlined.
export function mapBodyParams(
  section: Section,
  reason: undefined | Reason,
  // A param already mapped adds nothing, so a recursive call passing a body's
  // param back to it settles on what its other calls pass.
  seen?: Set<ParamBinding>,
): Reason | undefined {
  if (!reason) return;
  let mapped: Sources | undefined;
  const params = bindingUtil.filter(reason.param, (param) => {
    if (isSameOrAncestorSection(param.section, section)) return true;
    seen ??= new Set();
    if (!seen.has(param)) {
      seen.add(param);
      mapped = mergeSources(mapped, param.callSiteSources);
    }
    return false;
  });
  if (params === reason.param) return reason;
  return mergeSources(
    mapBodyParams(section, mapped, seen),
    withSources(reason, reason.state, params),
  );
}

// Read only when a caller's params (or `$global`) change, so each call site
// guards it.
export function isGuardedReason(
  reason: undefined | Reason,
): reason is Sources & { state: undefined; always: undefined } {
  return !!reason && !reason.always && !reason.state;
}

// Read when state changes; state only has readers when it can change on the
// client, which keeps its signal (and everything it renders) in the bundle.
export function isStateReason(reason: undefined | Reason): reason is Sources {
  return !!reason && !reason.always && !!reason.state;
}

export function getSourcesForExpr(expr: t.NodeExtra) {
  const root = getCanonicalExpr(expr);
  if (isReferencedExtra(root)) {
    const sources = getSourcesForReferencedBindings(
      getReferencedBindings(root),
    );
    return getGlobalReads(root)
      ? mergeSources(globalSources, sources)
      : sources;
  }
}

export function getSourcesForExprs(exprs: Opt<t.NodeExtra>) {
  return reduce(exprs, mergeExprSources);
}

// Sources settle before reasons. Each member of a wide intersection asks for
// the same union, including while deciding which partners a patch fills.
export const bindingSourcesSettled = createAnalysisFlag();
const intersectionSources = createOutputMap<Intersection, Sources | null>();

export function getSourcesForReferencedBindings(bindings: ReferencedBindings) {
  if (!Array.isArray(bindings)) return bindings?.sources;
  if (bindings.length === 2)
    return mergeSources(bindings[0].sources, bindings[1].sources);
  if (isTranslate() || bindingSourcesSettled.enabled()) {
    return (
      intersectionSources.ensure(bindings, mergeIntersectionSources) ??
      undefined
    );
  }
  return reduce(bindings, mergeBindingSources);
}

function mergeIntersectionSources(intersection: Intersection) {
  return reduce(intersection, mergeBindingSources) ?? null;
}

// The sources of the call site's expressions for a set of its child's params.
export function getCallSiteSources(
  exprs: KnownExprs,
  params: Opt<ParamBinding>,
) {
  return reduce(params, mergeCallSiteSources, undefined, exprs);
}

// The sources of a call site's expressions, plus what a function among them reads when invoked:
// where a group updates from, not what makes the function anew.
export function getPassedSources(exprs: Opt<t.NodeExtra>) {
  return reduce(exprs, mergePassedSources);
}

// What reruns the call site expressions passing content to the bindings that
// derive from it, down the property path it lands at.
export function getSourcesForDerived({
  binding,
  exprs,
  properties,
}: NonNullable<Section["derives"]>) {
  if (exprs) {
    return reduce(binding, (sources: Sources | undefined, binding) =>
      mergeSources(
        sources,
        getCallSiteSources(
          exprs,
          getDeepestPropertyAlias(binding, properties) as ParamBinding,
        ),
      ),
    );
  }
}

function mergeExprSources(sources: Sources | undefined, expr: t.NodeExtra) {
  return mergeSources(sources, getSourcesForExpr(expr));
}

function mergeBindingSources(sources: Sources | undefined, binding: Binding) {
  return mergeSources(sources, binding.sources);
}

function mergeCallSiteSources(
  sources: Sources | undefined,
  param: ParamBinding,
  exprs: KnownExprs,
) {
  return mergeSources(
    sources,
    getSourcesForExprs(mapParamBindingToExpr(exprs, param)),
  );
}

function mergePassedSources(sources: Sources | undefined, expr: t.NodeExtra) {
  return mergeSources(
    mergeExprSources(sources, expr),
    getSourcesForReferencedBindings(getReferencedBindingsInFunction(expr)),
  );
}

// Dereferences params through the call site's expressions (every one of
// them without expressions), keeping the others in their own terms: the
// deriving program's params (`ownParams`), or every other program's,
// for a reason a deriving template recorded in its own terms.
export function mapParamReason(
  body: Section,
  reason: Sources,
  exprs: KnownExprs | undefined,
  ownParams: boolean,
): Reason | undefined {
  let mapped: Reason | undefined;
  // The params kept in their own terms: mapping one drops it.
  const params = bindingUtil.filter(reason.param, (param) => {
    if ((param.section.program === body.program) !== ownParams) return true;
    mapped = exprs
      ? mergeSources(mapped, getCallSiteSources(exprs, param))
      : ALWAYS;
    return false;
  });
  // Another template's state is nothing this one tracks, nor is the called
  // body's past its call: each is read always.
  const state = exprs
    ? getStateSurvivingCall(reason.state, body)
    : bindingUtil.filter(reason.state, isOwnBinding);
  const foreignState = state !== reason.state;
  if (params === reason.param && !foreignState) return reason;
  return mergeSources(
    mergeSources(mapped, withSources(reason, state, params)),
    foreignState ? ALWAYS : undefined,
  );
}

// State survives a call only from outside the body it renders: the body's own
// belongs to the instance the call renders, not to any other reading it.
export function getStateSurvivingCall(state: Sources["state"], body: Section) {
  return bindingUtil.filter(state, isDeclaredOutside, body);
}

function isDeclaredOutside(binding: Binding, body: Section) {
  return !isSameOrAncestorSection(body, binding.section);
}

// The call site expressions a child template's params derive from, keyed the
// way the child destructures them; `value` is the whole-value expression.
export interface KnownExprs {
  known?: Record<string, KnownExprs>;
  value?: t.NodeExtra;
}

export function mapParamReasonToExpr(
  exprs: KnownExprs,
  reason: Opt<ParamBinding>,
): Opt<t.NodeExtra>;
export function mapParamReasonToExpr(
  exprs: KnownExprs,
  reason: boolean | Opt<ParamBinding>,
): Opt<t.NodeExtra> | true;
export function mapParamReasonToExpr(
  exprs: KnownExprs,
  reason: boolean | Opt<ParamBinding>,
) {
  if (reason) {
    if (reason === true) return true;
    const result = new Set<t.NodeExtra>();
    forEach(reason, (prop) => {
      forEach(mapParamBindingToExpr(exprs, prop), (expr) => {
        result.add(expr);
      });
    });
    return fromIter(result);
  }
}

export function mapParamBindingToExpr(
  exprs: KnownExprs,
  binding: ParamBinding,
): Opt<t.NodeExtra> {
  // Property-less with an aliased binding covers every whole-value link: rests,
  // rest grains, and aliases.
  const isWholeAlias =
    binding.property === undefined && binding.aliasOf !== undefined;
  const curExpr = getKnownExprsAt(exprs, binding);

  if (isWholeAlias) {
    let result: Opt<t.NodeExtra> = curExpr.value;
    if (curExpr.known) {
      for (const key in curExpr.known) {
        if (!propertiesUtil.has(binding.excludeProperties, key)) {
          result = concat(result, curExpr.known[key].value);
        }
      }
    }
    return result;
  }

  return curExpr.value;
}

// The call site's known expressions at `binding`, passing through property-less
// links; past the properties it lists, only the value expression holding it.
function getKnownExprsAt(exprs: KnownExprs, binding: Binding): KnownExprs {
  const aliased = binding.aliasOf;
  if (!aliased) return exprs;
  const known = getKnownExprsAt(exprs, aliased);
  return binding.property === undefined || !known.known
    ? known
    : (known.known[binding.property] ?? { value: known.value });
}

export function applyReasonExprs(section: Section) {
  for (const slot of section.slots) {
    addReason(slot, getSourcesForExprs(slot.reasonExprs));
  }
}

// Each reason a node of the section resumes for, kept apart so each one's guard
// stays buildable.
export function getNodeReasons(section: Section) {
  return section.structure?.reduce<Reasons | undefined>(
    addNodeReason,
    undefined,
  );
}

function addNodeReason(reasons: Reasons | undefined, op: StructureOp) {
  const reason =
    typeof op === "object" &&
    op.kind === StructureKind.Node &&
    op.binding &&
    getWriteReason(op.binding);
  return reason ? sourcesUtil.add(reasons, reason) : reasons;
}

// Slot reasons only grow. A pass that adds no source settles them.
let reasonsVersion = 0;
export function getReasonsVersion() {
  return reasonsVersion;
}

// Exists as the single point of adding structural params: call sites roll
// them up from their callees', so revisit them on change.
export function addStructuralParams(
  section: Section,
  params: ParamReasonGroup,
) {
  if (!bindingUtil.isSuperset(section.structuralParams, params)) {
    revisitCallers(section);
    section.structuralParams = bindingUtil.union(
      section.structuralParams,
      params,
    );
  }
}
