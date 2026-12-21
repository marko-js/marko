import { getProgram } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import {
  type Binding,
  type BindingGetter,
  BindingType,
  type Intersection,
  type ParamBinding,
  type ReferencedBindings,
  bindingUtil,
  compareIntersections,
  getAliasRoot,
  allBindings,
  getAssignedObject,
  getPropertyPath,
  isDirectAlias,
  isInvokeOnlyBinding,
  isRest,
  propertiesUtil,
} from "./bindings";
import { finalizeContentDerives } from "./content-derives";
import { generateUid } from "./generate-uid";
import { type KnownTagExtra, settleCallSiteSources } from "./known-tag";
import { isPatch } from "./marko-config";
import {
  every,
  concat,
  filter,
  forEach,
  type Opt,
  type SortedOneMany,
  push,
  reduce,
  searchSorted,
  includes,
  some,
} from "./optional";
import {
  addAlwaysReason,
  addOwnerReason,
  addReasonExprs,
  addReason,
  applyReasonExprs,
  getSourcesForExpr,
  getSourcesForExprs,
  getSourcesForReferencedBindings,
  getStateSurvivingCall,
  mapParamBindingToExpr,
} from "./reasons";
import {
  type AssignedBindingExtra,
  type Read,
  type ReadExtra,
  type ReferencedExtra,
  type ReferencedFunctionExtra,
  type ResolvedRead,
  createResolvedRead,
  dropExpr,
  assignments,
  getBindingsDerivedFrom,
  getCanonicalExpr,
  getGlobalReads,
  getGlobalSignalReads,
  type GlobalSignal,
  getReferencedBindings,
  readsByExpression,
  referenceFinalizers,
  getValueReferences,
  isPureExpr,
  isReferencedExtra,
  setResolvedFunctionReads,
  setNameRead,
  setResolvedReads,
  isInitialValue,
} from "./references";
import { allocateRegistrationId, allocateSectionResumeIds } from "./resume-ids";
import {
  getForClosureIndex,
  forEachSection,
  getDirectClosures,
  isHoistedThrough,
  isOptionalBranch,
  type Section,
  sectionUtil,
  setReadsOwner,
  StructureKind,
  type StructureOp,
} from "./sections";
import { addSetupWork } from "./setup-work";
import { ensureSectionSlot, ensureSlot, SlotKind } from "./slots";
import {
  addGlobalReadReasons,
  isRenderedContent,
  someReachedRead,
} from "./solve-reasons";
import {
  ALWAYS,
  type Sources,
  createSources,
  globalSources,
  mergeSources,
  withSources,
} from "./sources";
import { createAnalysisSet } from "./state";

// Settles reads, assignments, pruning, sources and the reasons tags add, before
// the solve; each section's intersections are what the solve and ids read.
export function finalizeReferences() {
  const intersectionsBySection = new Map<Section, Intersection[]>();
  settleAssignments();
  pruneBindings();
  resolveAssignments();
  resolveReads(intersectionsBySection);
  forEachSection(finalizeContentDerives);
  resolveBindings();
  forEachSection(settleCallSiteSources);
  for (const finalize of referenceFinalizers) {
    finalize();
  }
  forEachSection(addSectionReasons);
  forEachSection(applyReasonExprs);
  return intersectionsBySection;
}

// Only emitted assignments count, so pruning can ask each binding directly. Any
// assignment leaves its change handler out of each rest beside its property.
function settleAssignments() {
  for (const idExtra of assignments) {
    const binding = idExtra.assignment;
    if (inEmittedExpr(idExtra)) {
      binding.assignments = push(binding.assignments, idExtra);
    }
    if (binding.property !== undefined && binding.aliasOf!.aliases) {
      for (const alias of binding.aliasOf!.aliases) {
        if (propertiesUtil.has(alias.excludeProperties, binding.property)) {
          alias.excludeProperties = propertiesUtil.add(
            alias.excludeProperties,
            binding.property + "Change",
          );
        }
      }
    }
  }
}

function pruneBindings() {
  for (const binding of allBindings) {
    if (binding.type !== BindingType.dom) {
      if (pruneBinding(binding)) {
        allBindings.delete(binding);
      }
    }
  }
}

// Even a write-only variable needs the path back to its owning scope.
function resolveAssignments() {
  for (const idExtra of assignments) {
    const binding = idExtra.assignment;
    if (inEmittedExpr(idExtra)) {
      setReadsOwner(idExtra.section, binding.section);
      addOwnerReason(idExtra.section, binding.section, ALWAYS);
    } else {
      binding.assignments = filter(binding.assignments, inEmittedExpr);
    }
  }
}

function resolveReads(intersectionsBySection: Map<Section, Intersection[]>) {
  for (const [expr, keptReads] of readsByExpression) {
    const reads = keptReads ?? undefined;
    if (isReferencedExtra(expr)) {
      const exprBindings = resolveReferencedBindings(
        expr,
        reads,
        intersectionsBySection,
      );
      setResolvedReads(
        expr,
        exprBindings.referencedBindings,
        exprBindings.constantBindings,
        exprBindings.globalBindings,
      );
      if (getGlobalReads(expr)) {
        (expr.section.globalReadExprs ||= []).push(expr);
      }
      if (!exprBindings.referencedBindings) {
        // With no resolved references, any statement this expression keys
        // lands in its section's setup signal.
        addSetupWork(expr.section);
      }
      forEach(exprBindings.lazyBindings, markLazyRead);
      expr.section.referencedClosures = bindingUtil.union(
        expr.section.referencedClosures,
        exprBindings.referencedClosures,
      );
      expr.section.referencedConstants = bindingUtil.union(
        expr.section.referencedConstants,
        exprBindings.referencedConstants,
      );
      if (exprBindings.closureSection) {
        setReadsOwner(expr.section, exprBindings.closureSection);
        if (readsValuesOnResume(expr)) {
          addOwnerReason(expr.section, exprBindings.closureSection, ALWAYS);
        }
      }
      if (exprBindings.hoistedSection) {
        setReadsOwner(expr.section, exprBindings.hoistedSection);
        addOwnerReason(expr.section, exprBindings.hoistedSection, ALWAYS);
      }

      if (expr.isEffect) {
        if (readsValuesOnResume(expr)) {
          forEach(exprBindings.referencedBindings, addAlwaysReason);
          forEach(exprBindings.constantBindings, addAlwaysReason);
        }
        forEach(exprBindings.lazyBindings, addAlwaysReason);
      } else {
        forEach(reads, addRetainedReadReason, expr);
      }

      if (exprBindings.allBindings) {
        resolveFunctionReads(
          expr,
          exprBindings,
          exprBindings.allBindings,
          reads,
        );
      }
    }
  }
}

// Each function the expression holds reads what it resolves to when invoked.
// Apart from `resolveReads`, whose hot loop then stays optimized.
function resolveFunctionReads(
  expr: ReferencedExtra,
  exprBindings: ReturnType<typeof resolveReferencedBindings>,
  allBindings: SortedOneMany<Binding>,
  reads: Opt<Read>,
) {
  const exprFnReads = reduce(reads, addReadByFunction);
  if (exprFnReads) {
    for (const [fn, fnReads] of exprFnReads) {
      const fnBindings =
        fn === expr
          ? exprBindings
          : resolveReferencedBindingsInFunction(
              allBindings,
              fnReads,
              exprBindings.globalBindings,
            );
      // The function itself still reads lazy bindings when invoked.
      setResolvedFunctionReads(
        fn,
        fn === expr
          ? bindingUtil.union(
              fnBindings.referencedBindings,
              exprBindings.lazyBindings,
            )
          : fnBindings.referencedBindings,
        fnBindings.constantBindings,
        fnBindings.globalBindings,
      );
    }
  }
}

// The reads inside each function an expression holds, by its outermost one.
function addReadByFunction(
  byFn: Map<ReferencedFunctionExtra, Opt<Read>> | undefined,
  read: Read,
) {
  const fn = read.fnRoot;
  if (fn) (byFn ??= new Map()).set(fn, push(byFn.get(fn), read));
  return byFn;
}

// A value retained as written keeps what it reads outside a function, so client
// code reads those with it.
function addRetainedReadReason(read: Read, expr: ReferencedExtra) {
  if (!read.fnRoot && read.extra.exprRoot.retained) {
    addReasonExprs(ensureSlot(read.binding), expr);
  }
}

function addBindingName({ name }: Binding, names: Set<string>) {
  names.add(name);
}

function setCallReadsOwner(call: KnownTagExtra, owner: Section) {
  setReadsOwner(call.childScopeBinding.section, owner);
}

function addClosureSection(closure: Binding, section: Section) {
  closure.closureSections = sectionUtil.add(closure.closureSections, section);
  addOwnerReason(section, closure.section, closure.sources);
}

function setReadHolder(read: Read, holder: Binding) {
  read.holder = holder;
}

// Sources, names, hoists, section membership, and closures, per binding.
function resolveBindings() {
  const bindingNamesBySection = new Map<Section, Set<string>>();
  for (const binding of allBindings) {
    const { name, section } = binding;
    // `$global` bindings resolve sources only: no collision rename (it
    // would burn a UID and shift later generated names), no section
    // membership, no closures — reads compile verbatim.
    if (binding.type === BindingType.global) {
      resolveBindingSources(binding);
      continue;
    }
    if (binding.type !== BindingType.dom) {
      resolveBindingSources(binding);

      let bindingNames = bindingNamesBySection.get(section);
      if (!bindingNames) {
        bindingNamesBySection.set(section, (bindingNames = new Set()));
        forEach(section.bindings, addBindingName, bindingNames);
      }
      if (bindingNames.has(binding.name)) {
        binding.name = generateUid(name);
      }
    }

    const { hoistTo } = binding;
    if (hoistTo) {
      addAlwaysReason(binding);
      if (hoistTo !== binding.section) {
        binding.section.hoisted = bindingUtil.add(
          binding.section.hoisted,
          binding,
        );
      }

      // Each owner up to the hoist holds its child's scopes, which an
      // optional branch's own scopes already are.
      for (
        let section = binding.section;
        section !== hoistTo;
        section = section.parent!
      ) {
        if (!isOptionalBranch(section)) {
          addReason(
            ensureSectionSlot(section, SlotKind.Scopes, section.parent!),
            ALWAYS,
          );
        }
        if (section.parent !== hoistTo) {
          section.parent!.isHoistThrough = true;
        }
      }
    }

    const canonicalBinding = binding.canonical;
    // A direct alias shares its root's slot, which the root adds on its own
    // turn; a pruned root needs none.
    if (canonicalBinding === binding) {
      section.bindings = bindingUtil.add(section.bindings, binding);
    }
    bindingNamesBySection.get(section)?.add(canonicalBinding.name);
    if (binding.localOf) {
      section.localClosures = bindingUtil.add(section.localClosures, binding);
    }
  }
}

function addSectionReasons(section: Section) {
  // A call links the body's scope to its owner through the calling scopes;
  // sections run in order, so a body's own calls come after it.
  if (section.readsOwner) {
    forEach(section.renderedBy, setCallReadsOwner, section.parent!);
  }

  if (section.isHoistThrough) {
    addReason(ensureSectionSlot(section, SlotKind.Scope), ALWAYS);
  }

  // A closure's changes reach the section through its owner chain.
  forEach(section.referencedClosures, addClosureSection, section);

  if (isOptionalBranch(section)) {
    const closureSources = getSourcesForReferencedBindings(
      getDirectClosures(section),
    );
    const branchSlot = ensureSectionSlot(section, SlotKind.Branch);
    addReason(
      branchSlot,
      isHoistedThrough(section)
        ? mergeSources(ALWAYS, closureSources)
        : closureSources,
    );
    addReasonExprs(branchSlot, section.branchExpr);
    addReasonExprs(
      ensureSlot(section.branch.tag.nodeBinding),
      section.branchExpr,
    );
  }

  addGlobalReadReasons(section);
}

// Dense per-section ids for bindings, intersections, and closure accessors.
export function allocateIds(
  intersectionsBySection: Map<Section, Intersection[]>,
) {
  const closureIdEnds = new Map<Section, number>();
  forEachSection((section) => {
    const { bindings } = section;
    const intersectionSources = new Map<Intersection, Binding | undefined>();
    const intersectionMeta = (section.intersections = new Map());
    // A `$global` read beside other values renders once per run, as their intersection with its
    // keys. It joins after the solve, which has already given its reads their reasons.
    if (section.globalReadExprs) {
      const globals = new Map<ReferencedBindings, GlobalSignal>();
      const keysOnly = new Map<Section, Intersection[]>();
      for (const expr of section.globalReadExprs) {
        const refs = getReferencedBindings(expr);
        const keys = getGlobalSignalReads(expr, getGlobalReads(expr)!);
        const reads = bindingUtil.union(refs, keys);
        const key = Array.isArray(reads)
          ? getCanonicalIntersection(
              refs ? intersectionsBySection : keysOnly,
              section,
              reads,
            )
          : reads;
        let signal = globals.get(key);
        if (!signal) {
          signal = {
            subscriptionId: undefined,
            refs,
            keys,
            intersection: refs && Array.isArray(key) ? key : undefined,
          };
          globals.set(key, signal);
        }
        expr.globalSignal = signal;
      }
    }
    const intersections = (intersectionsBySection.get(section) || []).filter(
      (intersection) => {
        const source = getIntersectionSource(
          intersection,
          section,
          intersectionSources,
        );
        if (source) intersectionMeta.set(intersection, { source });
        return !source;
      },
    );
    let anchors: Map<Intersection, Binding | undefined> | undefined;
    if (intersections.length) {
      const sectionAnchors = (anchors = new Map());
      for (const intersection of intersections) {
        // Members are of the section or its ancestors, so owned ones trail; `$global` keys hold
        // no id, so the anchor is the last other member.
        const anchor = intersection.findLast(
          (member) => member.type !== BindingType.global,
        )!;
        if (anchor.section === section) {
          sectionAnchors.set(intersection, anchor);
        }
      }

      // Renders run in id order, so a closure-only intersection must come
      // before the owned derived binding that may derive from it.
      intersections.sort((a, b) => {
        const aAnchor = sectionAnchors.get(a);
        const bAnchor = sectionAnchors.get(b);
        return aAnchor
          ? bAnchor
            ? bindingUtil.compare(aAnchor, bAnchor)
            : 1
          : bAnchor
            ? -1
            : 0;
      });
    }

    let intersectionIndex = 0;
    let nextId = 0;
    // The walker stores each node it reaches at the next scope index, so the
    // walk numbers the section's dom bindings.
    const walked = new Set<Binding>();
    for (const op of section.structure || []) {
      const binding = getWalkedBinding(op);
      if (binding) {
        walked.add(binding);
        binding.id = nextId++;
        nextId += binding.reserveSize;
      }
    }
    let intersection: Intersection;
    const assignIntersectionId = (intersection: Intersection) => {
      intersectionMeta.set(intersection, {
        source: undefined,
        id: nextId++,
        returnedBy: getLastOwnSourceReturn(intersection, section),
      });
    };
    forEach(bindings, (binding) => {
      if (walked.has(binding)) return;
      // Unanchored intersections slot in right after the dom ids, ahead of
      // every other owned binding.
      if (binding.type !== BindingType.dom) {
        while (
          intersectionIndex < intersections.length &&
          !anchors!.get((intersection = intersections[intersectionIndex]))
        ) {
          intersectionIndex++;
          assignIntersectionId(intersection);
        }
      }
      binding.id = nextId++;
      nextId += binding.reserveSize;
      while (
        intersectionIndex < intersections.length &&
        anchors!.get((intersection = intersections[intersectionIndex])) ===
          binding
      ) {
        intersectionIndex++;
        assignIntersectionId(intersection);
      }
    });

    while (intersectionIndex < intersections.length) {
      intersection = intersections[intersectionIndex];
      intersectionIndex++;
      assignIntersectionId(intersection);
    }

    // Closure accessor ids trail the id space, then every ancestor's closure ids,
    // so the closures one section reads never share a signal index key.
    let closureId = section.parent ? closureIdEnds.get(section.parent)! : 0;
    forEach(bindings, (binding) => {
      if (binding.closureSections) {
        closureId = Math.max(closureId, nextId);
        binding.closureId = closureId;
        // Each `<for>` body reading it, but for selectors, renders its rows in
        // one of these slots.
        closureId += getForClosureIndex(binding) || 1;
      }
    });
    closureIdEnds.set(section, closureId);
    allocateSectionResumeIds(section);
  });
}

function getWalkedBinding(op: StructureOp) {
  return typeof op === "object" &&
    (op.kind === StructureKind.Node || op.kind === StructureKind.Child)
    ? op.binding
    : undefined;
}

// The last tag in this section whose child returns a value the bindings read or
// derive from, whose scope offset a render of them waits for.
export function getLastOwnSourceReturn(
  bindings: ReferencedBindings,
  section: Section,
) {
  if (!section.returnedVars) return;
  let last: Binding | undefined;
  const seen = new Set<Binding>();
  // Another section's tag has no scope offset on this scope.
  const track = (binding: Binding) => {
    if (binding.section === section && !seen.has(binding)) {
      seen.add(binding);
      const { returnedBy } = binding;
      if (returnedBy && (!last || last.id < returnedBy.scope.id)) {
        last = returnedBy.scope;
      }
      forEach(getBindingsDerivedFrom(binding), track);
      forEach(binding.sources?.state, track);
      forEach(binding.sources?.param, track);
    }
  };
  forEach(bindings, track);
  return last;
}

function getIntersectionSource(
  intersection: Intersection,
  section: Section,
  resolved: Map<Intersection, Binding | undefined>,
) {
  if (!resolved.has(intersection)) {
    resolved.set(intersection, undefined);
    resolved.set(
      intersection,
      resolveIntersectionSource(intersection, section, resolved),
    );
  }
  return resolved.get(intersection);
}

function resolveIntersectionSource(
  intersection: Intersection,
  section: Section,
  resolved: Map<Intersection, Binding | undefined>,
) {
  let sources: Sources | undefined;
  for (const member of intersection) {
    if (!member.sources) return undefined;
    if (member.section !== section || isDirectAlias(member)) return undefined;
    const rootIntersection = getRootIntersection(member);
    if (
      rootIntersection &&
      (rootIntersection === true ||
        !getIntersectionSource(rootIntersection, section, resolved))
    ) {
      return undefined;
    }
    sources = mergeSources(sources, member.sources);
  }

  // A `$global` member changes apart from the source beside it (only a patch changes
  // `$global` after render), so the intersection runs on its own.
  if (!sources || (sources.state && sources.param) || sources.global) {
    return undefined;
  }

  const source = sources.state || sources.param;
  return source &&
    !Array.isArray(source) &&
    source.section === section &&
    !source.returnedBy
    ? source
    : undefined;
}

const resolvedSources = createAnalysisSet<Binding>();

function resolveBindingSources(binding: Binding) {
  if (!resolvedSources.add(binding)) return;

  switch (binding.type) {
    case BindingType.param:
      binding.sources = createSources(
        undefined,
        binding.canonical as ParamBinding,
      );
      return;
    case BindingType.global:
      binding.sources = globalSources;
      return;
  }

  const aliasRoot = getAliasRoot(binding);
  if (aliasRoot !== binding) {
    resolveBindingSources(aliasRoot);
    binding.sources = aliasRoot.sources;
  } else if (
    binding.type === BindingType.let &&
    (binding.assignments || isPatch())
  ) {
    // A patch build keeps every `<let>` as client state, assigned or not.
    binding.sources = createSources(binding, undefined);
    if (isPatch()) resolveInitialValue(binding);
  } else {
    resolveDerivedSources(binding);
  }
}

// A `<let>`'s initial value: what its value reads (a change handler is no part of it), through
// those of the state it reads, and whether it reads only initial values (of `<let>`s created with
// its scope).
function resolveInitialValue(binding: Binding) {
  const extra = binding.derivedFrom as ReferencedExtra;
  const reads = readsByExpression.get(extra) ?? undefined;
  const sources = reduce(
    getReferencedBindings(extra),
    mergeValueSources,
    // Only a controlled value follows changes to the globals it reads.
    !isInitialValue(extra) && some(reads, isValueReadOfGlobal)
      ? globalSources
      : undefined,
    reads,
  );
  binding.initialValueSources = reduce(
    sources?.state,
    mergeInitialValueSources,
    sources,
  );
  binding.readsInitialValues = every(
    sources?.state,
    readsInitialValuesIn,
    binding.section,
  );
}

function mergeValueSources(
  sources: Sources | undefined,
  ref: Binding,
  reads: Opt<Read>,
) {
  return some(reads, isValueReadOf, ref)
    ? mergeResolvedSources(sources, ref)
    : sources;
}

function isValueReadOfGlobal(read: Read) {
  return (
    read.binding.type === BindingType.global &&
    !read.extra.exprRoot.changeHandler
  );
}

function isValueReadOf(read: Read, ref: Binding) {
  return read.extra.read?.binding === ref && !read.extra.exprRoot.changeHandler;
}

function readsInitialValuesIn(state: Binding, section: Section) {
  return state.readsInitialValues && state.section === section;
}

export function mergeInitialValueSources(
  sources: Sources | undefined,
  state: Binding,
) {
  return mergeSources(sources, state.initialValueSources);
}

function resolveDerivedSources(binding: Binding) {
  const exprs = binding.derivedFrom;

  if (exprs === undefined) {
    const tag = binding.returnedBy?.exprs?.value;
    binding.sources =
      isPatch() && tag
        ? getDynamicReturnSources(binding, tag)
        : createSources(binding, undefined);
    return;
  }
  // A `$global` key a child's `<return>` reads changes its variable too.
  const { returnedBy } = binding;
  const returned = returnedBy?.section?.returnValueExpr;
  if (returned && getSourcesForExpr(returned)?.global) {
    binding.sources = globalSources;
  }
  if (exprs) {
    binding.sources = resolveValueSources(binding, exprs, binding.sources);
  }
  if (returnedBy) {
    const intersection = getValueIntersection(getReferencedBindings(returned));
    // A child can queue its return even when the caller passes just one
    // changing input. An intersection collapsed into its source runs inline.
    if (
      intersection &&
      (intersection === true ||
        !returnedBy.section!.intersections?.get(intersection)?.source)
    )
      binding.intersection = true;
    if (binding.sources) {
      mapReturnedParams(binding, binding.sources, returnedBy);
    }
    // The tag's child scope resumes for its variable when its sources change.
    addReason(ensureSlot(returnedBy.scope), binding.sources);
  }
}

// A template return follows its inputs unless the child owns state.
// Keep renderer dispatch unless a global read needs the server's value too.
function getDynamicReturnSources(binding: Binding, tag: t.MarkoTagExtra) {
  if (
    !tag.tagNameTemplates ||
    (isRenderedContent(binding) &&
      !someReachedRead(binding, true, readsGlobalValue))
  )
    return createSources(binding, undefined);
  let global: Sources | undefined;
  for (const template of tag.tagNameTemplates) {
    const sources = getSourcesForExprs(template.section!.returnValueExpr);
    if (sources?.state) return createSources(binding, undefined);
    if (sources?.global) global = globalSources;
  }
  binding.intersection = true;
  return resolveValueSources(binding, tag, global);
}

// A returned parameter contributes its caller's intersection as well as its sources.
function resolveValueSources(
  binding: Binding,
  exprs: Opt<t.NodeExtra>,
  sources: Sources | undefined,
) {
  const refs = getValueReferences(exprs);
  sources = reduce(refs, mergeResolvedSources, sources);
  binding.intersection ||= getValueIntersection(refs);
  return some(exprs, readsGlobalValue)
    ? mergeSources(sources, globalSources)
    : sources;
}

// A tag variable takes a `<define>` body's params from what its call passes, and
// is its own source for the body's state, held by the instance that call renders.
function mapReturnedParams(
  binding: Binding,
  sources: Sources,
  { section, exprs }: NonNullable<Binding["returnedBy"]>,
) {
  let mapped: Sources | undefined;
  const params = bindingUtil.filter(sources.param, (param) => {
    if (param.section !== section) return true;
    mapped = resolveValueSources(
      binding,
      mapParamBindingToExpr(exprs!, param),
      mapped,
    );
    return false;
  });
  const state = getStateSurvivingCall(sources.state, section!);
  // A definition reads enclosing values in a queued closure.
  if (section!.parent && (state || params)) binding.intersection = true;
  if (state !== sources.state) {
    mapped = mergeSources(mapped, createSources(binding, undefined));
  }
  if (params !== sources.param || state !== sources.state) {
    binding.sources = mergeSources(mapped, withSources(sources, state, params));
  }
}

// A `<let>`'s initial value reads `$global` once, at creation, as `getValueReferences`
// reads its bindings.
function readsGlobalValue(expr: t.NodeExtra) {
  return !isInitialValue(expr) && !!getGlobalReads(expr);
}

function mergeResolvedSources(sources: Sources | undefined, ref: Binding) {
  resolveBindingSources(ref);
  return mergeSources(sources, ref.sources);
}

function getValueIntersection(refs: ReferencedBindings) {
  return Array.isArray(refs) ? refs : refs && getRootIntersection(refs);
}

function getRootIntersection(binding: Binding) {
  return getAliasRoot(binding).intersection;
}

// An effect runs on resume with the values it references, unless it reads back
// a value its tag retained.
export function readsValuesOnResume(expr: t.NodeExtra) {
  return !!expr.isEffect && !expr.retained;
}

function inEmittedExpr({ exprRoot, section }: AssignedBindingExtra) {
  return !section.dropped && !getCanonicalExpr(exprRoot).dropped;
}

// A value with no side effects, or a call site's value, which only the child
// bindings derived from it observe.
function isDroppableValue(expr: t.NodeExtra) {
  return (
    (isPureExpr(expr) || !!expr.callSiteExprs) && !expr.merged && !expr.dropped
  );
}

// A value several bindings derive from (each child reading one call site's
// attribute expression) stays while any of them is read.
function dropUnreadValue(expr: t.NodeExtra) {
  if (isDroppableValue(expr) && every(expr.derives, isPrunedBinding)) {
    dropExpr(expr as ReferencedExtra);
  }
}

function isPrunedBinding(binding: Binding) {
  return !!binding.pruned;
}

function pruneBinding(binding: Binding): boolean {
  if (binding.pruned !== undefined) {
    return binding.pruned;
  }

  // A read from an unread binding's droppable value is no read: judge those
  // bindings first (one met again mid way counts as read).
  binding.pruned = false;
  if (binding.reads) {
    for (const read of binding.reads.keys()) pruneDerived(read);
  }
  // Likewise an assignment from such a value.
  forEach(binding.assignments, pruneAssignmentDerived);

  // An expression that also reads an ancestor reads this through it, and one
  // reading a property assigned in place reads it from the object, kept current.
  if (binding.reads) {
    const assignedObject = getAssignedObject(binding);
    for (const [expr, reads] of binding.reads) {
      const ancestor = assignedObject
        ? getNearestReadBy(assignedObject, expr) || assignedObject
        : binding.aliasOf &&
          !isRest(binding) &&
          getNearestReadBy(binding.aliasOf, expr);
      if (ancestor) {
        forEach(reads, setReadHolder, ancestor);
        const ancestorReads = (ancestor.reads ??= new Map());
        ancestorReads.set(expr, concat(ancestorReads.get(expr), reads));
        binding.reads.delete(expr);
      }
    }
    // A collection is unset whenever it is empty.
    if (!binding.reads.size) binding.reads = undefined;
  }

  let shouldPrune = true;
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      if (pruneBinding(alias)) {
        binding.aliases.delete(alias);
      } else {
        shouldPrune = false;
      }
    }
    if (!binding.aliases.size) binding.aliases = undefined;
  }

  // A loop key is stored at its own accessor, so what it is a property of may go
  // unread; an alias of a key reads through the key.
  if (binding.propertyAliases) {
    for (const [key, alias] of binding.propertyAliases) {
      if (pruneBinding(alias)) {
        binding.propertyAliases.delete(key);
      } else if (
        alias.type !== BindingType.constant ||
        binding.type === BindingType.constant
      ) {
        shouldPrune = false;
      }
    }
    if (!binding.propertyAliases.size) binding.propertyAliases = undefined;
  }

  // Judged after its aliases, which can hand it their reads; an emitted
  // assignment calls the change handler in the id it reserves.
  const assigned = some(binding.assignments, inEmittedExpr);
  shouldPrune &&= !binding.reads && !(binding.reserveSize && assigned);

  const { returnedBy } = binding;
  if (returnedBy) {
    if (returnedBy.section) {
      if (assigned) addAlwaysReason(returnedBy.scope);
    } else if (assigned || !shouldPrune) {
      getProgram().node.extra.isInteractive = true;
      addAlwaysReason(returnedBy.scope);
    }
  }

  binding.pruned = shouldPrune;
  if (shouldPrune && !assigned) {
    // Its value is never emitted unless something else observes it, and the
    // reads and assignments inside the value go with it.
    if (binding.derivedFrom) {
      forEach(binding.derivedFrom, dropUnreadValue);
    }
  }

  return shouldPrune;
}

function pruneAssignmentDerived({ exprRoot }: AssignedBindingExtra) {
  pruneDerived(getCanonicalExpr(exprRoot));
}

function pruneDerived(expr: t.NodeExtra) {
  if (isDroppableValue(expr)) {
    forEach(expr.derives, pruneBinding);
  }
}

function resolveReferencedBindingsInFunction(
  refs: SortedOneMany<Binding>,
  reads: Opt<Read>,
  globals: ReferencedBindings,
) {
  let referencedBindings: ReferencedBindings;
  let constantBindings: ReferencedBindings;
  let globalBindings: ReferencedBindings;

  // Every closest reference is one of `refs`, so filtering keeps the order.
  const closest = new Set<Binding>();
  forEach(reads, ({ hoistSection, binding, holder }) => {
    if (hoistSection) {
      // hoisted/getter reads resolve through getters, not signals.
    } else if (binding.type === BindingType.constant) {
      if (bindingUtil.has(refs, binding)) {
        constantBindings = bindingUtil.add(constantBindings, binding);
      }
    } else if (binding.type === BindingType.global) {
      if (bindingUtil.has(globals, binding)) {
        globalBindings = bindingUtil.add(globalBindings, binding);
      }
    } else if (binding.type !== BindingType.dom) {
      closest.add(holder);
    }
  });
  if (closest.size) {
    referencedBindings = bindingUtil.filter(refs, (ref) => closest.has(ref));
  }

  return { referencedBindings, constantBindings, globalBindings };
}

// The nearest of a binding and its ancestors holding a read of the expression.
function getNearestReadBy(binding: Binding, expr: ReferencedExtra) {
  let cur = binding;
  while (!cur.reads?.has(expr)) {
    // A rest is a copy, so nothing above it is what it reads.
    if (!cur.aliasOf || isRest(cur)) return;
    cur = cur.aliasOf;
  }
  return cur;
}

// A direct alias has no slot of its own, so its slot owner stores the value.
function markLazyRead(binding: Binding) {
  binding.canonical.hasLazyReads = true;
}

function addBindingGetter(
  binding: Binding,
  hoistSection: Section | true,
  read: Read,
  expr: ReferencedExtra,
) {
  const section = hoistSection === true ? binding.section : hoistSection;
  const getters = (binding.getters ??= new Map<Section, BindingGetter>());
  let getter = getters.get(section);
  if (!getter) {
    getter = { hoisted: false, id: undefined };
    getters.set(section, getter);
  }
  getter.hoisted ||= hoistSection !== true;
  if (!getter.id && !read.extra.invoked && !isClientOnlyRead(read, expr)) {
    getter.id = allocateRegistrationId("getter", binding);
  }
}

function outermostSection(current: Section | undefined, section: Section) {
  return !current || section.depth < current.depth ? section : current;
}

// The server never runs an effect it does not send (a handler, a script), nor
// a function value only event handlers read, so a getter read there is never a
// value it writes.
function isClientOnlyRead({ fnRoot }: Read, expr: ReferencedExtra) {
  return (
    !!(expr.isEffect && expr.consumed) ||
    (!!fnRoot?.derives && every(fnRoot.derives, isInvokeOnlyBinding))
  );
}

// A lazy read is excluded from `referencedBindings` and instead reads the
// binding's scope slot on invocation, which its slot owner then stores.
export function isLazyRead(
  read: Read,
  binding: Binding,
  isChangeHandlerRead: boolean,
  expr: ReferencedExtra,
) {
  return (
    binding.type !== BindingType.constant &&
    ((read.deferred &&
      !isChangeHandlerRead &&
      !!read.extra.exprRoot.invokeOnly) ||
      (!!read.fnRoot && isComputedBy(binding, expr)))
  );
}

// Whether `expr` computes the binding: its own value, or the input of the call
// returning it. A function there runs only once the binding is set.
function isComputedBy(binding: Binding, expr: ReferencedExtra) {
  const root = getAliasRoot(binding);
  const exprs = root.returnedBy?.exprs;
  return exprs
    ? expr.callSiteExprs === exprs || expr === exprs.value
    : includes(expr.derives, root);
}

function resolveReferencedBindings(
  expr: ReferencedExtra,
  reads: Opt<Read>,
  intersectionsBySection: Map<Section, Intersection[]>,
) {
  let referencedBindings: ReferencedBindings;
  let constantBindings: ReferencedBindings;
  let allBindings: ReferencedBindings;
  let lazyBindings: ReferencedBindings;
  let globalBindings: ReferencedBindings;
  let referencedClosures: ReferencedBindings;
  let referencedConstants: ReferencedBindings;
  let closureSection: Section | undefined;
  let hoistedSection: Section | undefined;

  forEach(reads, (read) => {
    let { binding } = read;
    const { extra, hoistSection } = read;

    if (hoistSection) {
      extra.section = expr.section;
      extra.read = createResolvedRead(binding, undefined, false, hoistSection);
      addBindingGetter(binding, hoistSection, read, expr);
      // A hoisted read calls the getter from the section the getter is in.
      if (hoistSection !== true) {
        binding.hoistTo = outermostSection(binding.hoistTo, hoistSection);
        hoistedSection = outermostSection(hoistedSection, hoistSection);
      }
    } else {
      const isChangeHandlerRead = extra.assignmentTo === binding;
      if (isChangeHandlerRead) {
        binding = read.holder;
        // An assignment calls it from its slot, so the slot holds it.
        markLazyRead(binding);
      } else if (binding.type !== BindingType.global) {
        extra.section = expr.section;
        ({ binding } = extra.read =
          resolveConstantReference(binding) ??
          resolveExpressionReference(read));
      }
      if (binding.type === BindingType.global) {
        // `$global` reads stay verbatim member chains: no read slot,
        // no signal, no register-id participation.
        getProgram().node.extra.hasGlobalRead = true;
        // The paths read as the expression evaluates (a lazy read reads it live).
        if (!isLazyRead(read, binding, isChangeHandlerRead, expr)) {
          globalBindings = bindingUtil.add(globalBindings, binding);
        }
      } else if (binding.type !== BindingType.dom) {
        // A read outside a getter is from this section or an enclosing one; a
        // constant one already resolved to its outermost constant.
        const closure = binding.section !== expr.section && binding.canonical;
        if (isLazyRead(read, binding, isChangeHandlerRead, expr)) {
          // A lazy read subscribes to nothing.
          lazyBindings = bindingUtil.add(lazyBindings, binding);
        } else if (binding.type === BindingType.constant) {
          // A constant never changes, so even from an enclosing section it is
          // read in place rather than as a closure.
          constantBindings = bindingUtil.add(constantBindings, binding);
          if (closure) {
            referencedConstants = bindingUtil.add(referencedConstants, closure);
          }
        } else {
          referencedBindings = bindingUtil.add(referencedBindings, binding);
          if (closure) {
            referencedClosures = bindingUtil.add(referencedClosures, closure);
          }
        }
        // The outermost read bounds the owner chain.
        if (closure)
          closureSection = outermostSection(closureSection, closure.section);
      }
    }
    // A dynamic tag's name that is one read records it (`getNameRead`).
    if (isNameRead(extra)) setNameRead(expr, extra.read);
    allBindings = bindingUtil.add(allBindings, binding);
  });

  // A binding also read live by this expression stays subscribed.
  lazyBindings = bindingUtil.difference(lazyBindings, referencedBindings);

  if (Array.isArray(referencedBindings)) {
    referencedBindings = getCanonicalIntersection(
      intersectionsBySection,
      expr.section,
      referencedBindings,
    );
  }

  if (referencedBindings && constantBindings) {
    getCanonicalIntersection(
      intersectionsBySection,
      expr.section,
      bindingUtil.union(referencedBindings, constantBindings) as Intersection,
    );
  }

  return {
    referencedBindings,
    constantBindings,
    allBindings,
    lazyBindings,
    globalBindings,
    referencedClosures,
    referencedConstants,
    closureSection,
    hoistedSection,
  };
}

// A dynamic tag's name that is one read as written.
function isNameRead(extra: ReadExtra) {
  return extra === extra.exprRoot && !!extra.tagName;
}

// The section's one array equal to `intersection`, recorded when new, so equal
// reference binding groups are referentially equal.
function getCanonicalIntersection(
  intersectionsBySection: Map<Section, Intersection[]>,
  section: Section,
  intersection: Intersection,
) {
  const intersections = intersectionsBySection.get(section);
  if (!intersections) {
    intersectionsBySection.set(section, [intersection]);
  } else {
    const index = searchSorted(
      compareIntersections,
      intersections,
      intersection,
    );
    if (index >= 0) return intersections[index];
    intersections.splice(~index, 0, intersection);
  }
  return intersection;
}

function resolveConstantReference(binding: Binding): ResolvedRead | undefined {
  const root = getConstantRoot(binding);
  return root && createResolvedRead(root, getPropertyPath(binding, root));
}

// A property of a constant is constant, so it reads through the outermost
// constant: a property alias made after its root became one inherits the type.
function getConstantRoot(binding: Binding): Binding | undefined {
  let root: Binding | undefined;
  for (let cur = binding; cur.aliasOf; cur = cur.aliasOf) {
    if (cur.property === undefined && !isDirectAlias(cur)) break;
    if (cur.aliasOf.type === BindingType.constant) root = cur.aliasOf;
  }
  return root;
}

function resolveExpressionReference({ binding, holder, inOwnBody }: Read) {
  return holder === binding
    ? createResolvedRead(binding, undefined, inOwnBody)
    : createResolvedRead(holder, getPropertyPath(binding, holder));
}
