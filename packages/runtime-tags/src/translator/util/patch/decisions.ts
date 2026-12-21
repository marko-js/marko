// Per-tag patch decisions, from each expression's write sources
// (derived from its resolved reads) and its section's place in a patch render.
import * as t from "@marko/compiler/types";

import {
  type Binding,
  type ReferencedBindings,
  type Intersection,
  BindingType,
  bindingUtil,
  getDeclaredAlias,
  isRest,
} from "../bindings";
import { createOutputMemo, createPassMemo } from "../cyclic-memo";
import { mergeInitialValueSources } from "../finalize-references";
import { isRestReadByKey } from "../get-declared-binding-expression";
import type { KnownTagExtra } from "../known-tag";
import { isPatch } from "../marko-config";
import { every, reduce, some } from "../optional";
import {
  getPassedSources,
  getSourcesForExpr,
  getSourcesForReferencedBindings,
  isGuardedReason,
  type KnownExprs,
  mapParamReason,
  mapParamReasonToExpr,
} from "../reasons";
import { getConstantBindings, type ReferencedExtra } from "../references";
import { type DOMRuntimeFeature, linkRuntimeFeature } from "../runtime";
import {
  getCallerParamGroups,
  isLoopBody,
  isOptionalBranch,
  type ParamReasonGroup,
  type Section,
} from "../sections";
import { findSlot, SlotKind, type Slot } from "../slots";
import { getContentSites, isRenderedContent } from "../solve-reasons";
import {
  ALWAYS,
  hasCallerParamSource,
  hasUngatedSource,
  mergeSources,
  type Sources,
  withSources,
} from "../sources";
import { createAnalysisArray } from "../state";
import { TagNameType } from "../tag-name-type";
import { type Group, UNGATED, getWriteReason } from "../write-guard";
import {
  fillsInitialValue,
  getPatchFill,
  patchCreatesOrComposes,
} from "./refresh";
import {
  passesOrRendersContent,
  isKnownChildNode,
  patchesBranchesAt,
  patchFillsSection,
} from "./structure";

// A hole a patch writes (a value, a control's, a site it renders): in patch-written
// structure, not state-sourced unless it only seeds a created scope.
export function fillsHole(section: Section, extra: t.NodeExtra | undefined) {
  if (!patchFillsSection(section)) return false;
  const sources = getFillSources(extra);
  return !sources?.state || seedsOnly(section, sources);
}

// A native content attribute can also render a returned shell. The server
// checks the renderer at the call site, so the client still needs its signal.
export function mayFillHole(section: Section, extra: t.NodeExtra | undefined) {
  return (
    fillsHole(section, extra) ||
    (!!extra &&
      rendersNativeContent(extra) &&
      patchFillsSection(section) &&
      !!getReturnedContent(getReadSources(extra)))
  );
}

export function rendersNativeContent(extra: t.NodeExtra) {
  return extra.rendersContent && extra.tagNameType !== TagNameType.DynamicTag;
}

// Read only from `<let>`s at the initial value the server renders where the scope
// is created: the hole seeds a created scope alone.
function seedsOnly(section: Section, sources: Sources | undefined) {
  return (
    !!sources?.state &&
    !sources.param &&
    !sources.global &&
    patchCreatesOrComposes(section) &&
    every(sources.state, holdsInitialValue, section)
  );
}

// A `<let>` at the initial value the server renders as the section's scope is created:
// created with it, and unfilled.
function holdsInitialValue(state: Binding, section: Section) {
  return (
    state.readsInitialValues &&
    isCreatedWith(section, state.section) &&
    !fillsInitialValue(state)
  );
}

// The section's scope exists only as `owner`'s is created: the owner's own, a body
// every call renders in such a scope, or content its callee renders as it is created.
function isCreatedWith(section: Section, owner: Section): boolean {
  return (
    section === owner ||
    (section.renderedBy
      ? every(section.renderedBy, isCallCreatedWith, owner)
      : !!section.derives &&
        isCreatedWithCallee(section.derives) &&
        isCreatedWith(section.parent!, owner))
  );
}

function isCallCreatedWith(call: KnownTagExtra, owner: Section) {
  return isCreatedWith(call.childScopeBinding.section, owner);
}

// A recursive template reaches the content again at its own sites: that cycle adds
// no condition, since the branch ending the recursion answers on the way.
const isCreatedWithCallee = createOutputMemo(
  (derives: NonNullable<Section["derives"]>) => {
    const { unseen, sites, deepSites } = getContentSites(derives);
    return (
      !unseen &&
      !deepSites &&
      !!sites &&
      every(sites, isSiteCreatedWith, derives)
    );
  },
  true,
);

function isSiteCreatedWith(
  site: t.MarkoTagExtra,
  derives: NonNullable<Section["derives"]>,
) {
  const siteSection = site.nodeBinding!.section;
  const sources = getSourcesForExpr(site);
  return (
    (!sources ||
      (!!derives.exprs &&
        !mapParamReason(siteSection.program, sources, derives.exprs))) &&
    isCreatedWith(siteSection, siteSection.program)
  );
}

// The expression is a value as declared or passed, so reading it computes on nothing: a declared
// one (an alias reads as it), one input off its template's `input`, or a key a rest is read by.
export function isValueReference({ read }: t.NodeExtra) {
  if (!read || read.properties !== undefined) return false;
  const { canonical } = read.binding;
  const { aliasOf } = canonical;
  if (canonical.declared) return true;
  if (!aliasOf) return false;
  if (!aliasOf.section.parent && aliasOf.aliasOf === aliasOf.section.params) {
    return true;
  }
  const rest = getDeclaredAlias(aliasOf);
  return !!rest && isRest(rest) && isRestReadByKey(rest);
}

// The sources take client state: every `<let>` is, assigned or not.
export function hasClientState(sources: Sources | undefined) {
  return !!sources?.state;
}

// The tag name and inputs share one expression. Either can read client state.
export function isStatelessDynamicTagInput(expr: t.NodeExtra) {
  return (
    expr.tagNameType === TagNameType.DynamicTag &&
    !hasClientState(getReadSources(expr))
  );
}

// A seed-only hole: its `<let>`s' signals rewrite the node, so the page keeps its
// marker whatever the group.
export function keepsSeededMarker(
  section: Section,
  extra: t.NodeExtra | undefined,
) {
  return seedsOnly(section, getFillSources(extra));
}

// A read rendering a hole a patch fills (`fillsHole`): its value or content renders
// into its node, or it picks its tag's branch.
export function isFilledHole(read: ReferencedExtra) {
  // Only a branch selected by this return runs its setup when the client
  // renders the content. Other bodies need their own closure.
  const condition = read.section.branchExpr;
  if (condition && passesOrRendersContent(read)) {
    const returned = getReturnedContent(getReadSources(condition));
    if (returned && getReadSources(read)?.state === returned)
      return patchFillsSection(read.section);
  }
  return (
    !!(
      read.rendersValue ||
      read.rendersContent ||
      (read.nodeBinding && findSlot(read.nodeBinding, SlotKind.BranchExpr))
    ) && fillsHole(read.section, read)
  );
}

// A dynamic tag's variable ordinarily belongs to the client. A return independent
// of client state can instead name content that only a patch can fill.
export function getReturnedContent(
  sources: Sources | undefined,
  params?: ParamReasonGroup,
) {
  const binding = sources?.state;
  if (binding && !Array.isArray(binding)) {
    const tag: t.MarkoTagExtra | undefined = binding.returnedBy?.exprs?.value;
    if (
      tag?.tagNameTemplates?.every(hasStatelessReturn) &&
      !getSourcesForExpr(tag)?.state &&
      isRenderedContent(binding) &&
      (!params || some(params, isRenderedContent))
    )
      return binding;
  }
}

function hasStatelessReturn(template: t.ProgramExtra) {
  const value = template.section?.returnValueExpr;
  return !!value && !getSourcesForExpr(value)?.state;
}

// A slot the writer keys a patch entry on: a node's, or a branch or loop row a patch pairs.
export function isPatchKeyedSlot(slot: Slot) {
  return isPatch() && !!getPatchKeying(slot);
}

// What a patch keying the slot adds to its reason: always where a patch pairs through
// it, the caller groups of the values a patch writes into its node.
export function getPatchKeyedReason(slot: Slot) {
  const keying = isPatch() && getPatchKeying(slot);
  if (keying === "pairs") return ALWAYS;
  if (keying) {
    const rendered = reduce(slot.reasonExprs, mergeRenderedValueSources);
    // No call decides a source its caller groups don't gate.
    return hasUngatedSource(rendered) ? ALWAYS : rendered;
  }
}

// A scope with a patch-keyed node is written.
export const hasPatchKeyedNodes = createPassMemo(
  (section: Section) => section.slots.some(isPatchKeyedNode),
  false,
);

// What a write's group mask composes (`buildWriteGroupArgs` builds it): its caller
// groups, then the ungated group where it reads a source none gates, or (`seed`) only
// the caller groups' client bit.
export interface WriteGroups {
  groups: Group[];
  params?: Sources["param"];
  seed?: boolean;
}

// The groups of a write in `section` gating on `sources` (none: no caller group
// gates it, read as the server's); `stable`: never changes, a mask of `0`.
export function getWriteGroups(
  section: Section,
  sources: Sources | undefined,
  stable?: boolean,
): WriteGroups | undefined {
  if (stable) return { groups: [] };
  // A state-mixed write has no caller group (`ensureCallerParamGroups`).
  if (!isGuardedReason(sources)) return;
  const groups = getMaskGroups(section, sources);
  if (groups.length) return { groups, params: sources.param };
}

// The groups a mask in `section` composes for `sources`: the caller groups, then the ungated
// group where a source none gates is read; none where no caller group gates them.
export function getMaskGroups(section: Section, sources: Sources | undefined) {
  const groups: Group[] = getCallerParamGroups(sources?.param, section);
  if (groups.length && hasUngatedSource(sources)) groups.push(UNGATED);
  return groups;
}

// An expression's; a value fixed for the scope's lifetime (constant, `<id>`,
// `<define>`) only seeds a created scope.
export function getExprWriteGroups(
  section: Section,
  extra: t.NodeExtra | undefined,
) {
  const sources = getFillSources(extra);
  return seedsOnly(section, sources)
    ? getSeedWriteGroups(section, sources!.state)
    : getWriteGroups(section, sources, !sources);
}

// A seed of the states' initial values: the client's bit of the groups they read.
function getSeedWriteGroups(
  section: Section,
  states: Sources["state"],
): WriteGroups {
  const params = getStateInitialValueSources(states)?.param;
  return {
    groups: getCallerParamGroups(params, section),
    params,
    seed: true,
  };
}

// Whether a value's group args come from the caller groups of `section` (a call
// passes their bits), as `getRootGroupArgs` builds them.
export function hasCallerGroupsAt(
  sources: Sources | false | undefined,
  section: Section,
): sources is Sources & { param: NonNullable<Sources["param"]> } {
  return (
    !!sources &&
    isGuardedReason(sources) &&
    hasCallerParamSource(sources, section)
  );
}

// A mixed intersection with no caller group renders in place of its effects'
// entries. The DOM links the render wherever the HTML relies on it.
export function hasUnguardedRender(
  section: Section,
  rendered: Intersection | undefined,
  sources = rendered && getSourcesForReferencedBindings(rendered),
) {
  return !!rendered && !hasCallerGroupsAt(sources, section);
}

// A created scope's renders can queue the effect even where a live scope
// needs its entry. Otherwise the shell or the entry mounts it.
export function getEffectMount(
  section: Section,
  referencedBindings: ReferencedBindings,
  rendered: Intersection | undefined,
) {
  const sources = getSourcesForReferencedBindings(referencedBindings);
  if (hasUnguardedRender(section, rendered, sources)) return "render";
  if (
    some(sources?.state, queuesEffectForState, section) ||
    some(referencedBindings, isFilledInSection, section)
  )
    return "queued";
}

// An enclosing state's setup, a fill or a write cascades to the effect.
function queuesEffectForState(state: Binding, section: Section) {
  return (
    state.section !== section ||
    getPatchFill(state).fill ||
    getWriteReason(state)
  );
}

function isFilledInSection(binding: Binding, section: Section) {
  return binding.section === section && getPatchFill(binding).fill;
}

// The params whose caller groups say where the client renders a value alone: those it reads,
// and those its state's initial values read (a `<let>` starts from them).
export function getClientRendersParams(sources: Sources | undefined) {
  return (
    sources &&
    bindingUtil.union(
      sources.param,
      getStateInitialValueSources(sources.state)?.param,
    )
  );
}

// The params and `$global` each state's initial value reads, through other states.
// A controlled `<let>` that is no state root has no initial-value fact, so it answers none.
export function getStateInitialValueSources(states: Sources["state"]) {
  const sources = reduce(states, mergeInitialValueSources);
  return sources && withSources(sources, undefined, sources.param);
}

// Patch decisions share a read's sources after bindings settle.
export const getReadSources = createOutputMemo(getSourcesForExpr, undefined);

// What a patch write of the expression follows: its reads' sources, `$global`'s
// for the keys it reads, and its loop keys' (a key changes with its collection).
export function getFillSources(extra: t.NodeExtra | undefined) {
  return mergeSources(
    extra && getReadSources(extra),
    getSourcesForReferencedBindings(getConstantBindings(extra)),
  );
}

function mergeRenderedValueSources(
  sources: Sources | undefined,
  expr: t.NodeExtra,
) {
  return rendersServerValue(expr)
    ? mergeSources(sources, getFillSources(expr))
    : sources;
}

// A child's param intersects another, the call (`exprs`) passing client state among
// them: the client re-runs that intersection where its group is the client's.
export function intersectsClientState(
  param: Binding,
  exprs: KnownExprs | undefined,
) {
  return (
    !!exprs &&
    !!param.section.paramReasonGroups?.some(
      (params) =>
        Array.isArray(params) &&
        bindingUtil.has(params, param) &&
        !!getPassedSources(mapParamReasonToExpr(exprs, params))?.state,
    )
  );
}

// The runtime features a hole's patch entries apply through (its patchers, and
// `controllable` a spread re-claims), linked where a patch writes it.
export function linkHolePatcher(
  section: Section,
  extra: t.NodeExtra,
  ...features: (DOMRuntimeFeature | false)[]
) {
  if (isPatch()) {
    onReasonsSettled(() => {
      if (mayFillHole(section, extra)) {
        for (const feature of features) {
          if (feature) linkRuntimeFeature(feature);
        }
      }
    });
  }
}

// A patch link reads reasons (through fills), so it runs once the solve settles
// them, still at analysis exit, where the page entry reads linked features.
const settledFinalizers = createAnalysisArray<() => void>();

export function onReasonsSettled(finalize: () => void) {
  settledFinalizers.push(finalize);
}

export function finalizeReasonsSettled() {
  for (const finalize of settledFinalizers) finalize();
}

function isPatchKeyedNode(slot: Slot) {
  return slot.kind === SlotKind.Value && !!getPatchKeying(slot);
}

// Why a patch keys the slot, from sources and structure; being keyed is no
// reason.
const getPatchKeying = createPassMemo(computePatchKeying, undefined);

function computePatchKeying(slot: Slot) {
  if (slot.kind === SlotKind.Branch) {
    // A branch or loop row a patch pairs (an `<if>` branch by index, even
    // under a constant test).
    const section = slot.owner;
    if (
      isOptionalBranch(section) &&
      patchesBranchesAt(section.branch.tag.nodeBinding)
    ) {
      return "pairs";
    }
  } else if (
    slot.kind === SlotKind.Value &&
    slot.owner.type === BindingType.dom &&
    patchFillsSection(slot.section)
  ) {
    const node = slot.owner;
    if (isKnownChildNode(node)) {
      // A known child's scope, which a patch pairs through.
      return "pairs";
    } else if (some(node.branchBodies, isLoopBody) && patchesBranchesAt(node)) {
      // The marker of loop rows a patch pairs.
      return "pairs";
    } else if (some(slot.reasonExprs, rendersServerValue)) {
      return "values";
    }
  }
}

function rendersServerValue(extra: t.NodeExtra) {
  return !!extra.rendersValue && !getFillSources(extra)?.state;
}
