// Patch writers: the calls a flush's entries come from, with the param group
// guards, group args and boundary flags gating them.
import * as t from "@marko/compiler/types";

import { UpdatesFrom } from "../../../common/types";
import {
  type Binding,
  BindingType,
  bindingUtil,
  getDebugNames,
  getNearestDeclared,
  type Intersection,
  isInvokeOnlyBinding,
  isSectionParam,
  type ReferencedBindings,
  someDirectAlias,
  someBindingRead,
  someReadOf,
  someDerivedRead,
  somePart,
} from "../bindings";
import { createOutputMemo } from "../cyclic-memo";
import { generateUidIdentifier } from "../generate-uid";
import {
  getAccessorPrefix,
  getAccessorProp,
  getPatchKey,
} from "../get-accessor-enums";
import { getDeclaredBindingExpression } from "../get-declared-binding-expression";
import type { KnownTagExtra, ParamGroupSources } from "../known-tag";
import {
  every,
  forEach,
  fromIter,
  includes,
  type Opt,
  push,
  reduce,
  some,
  type SortedOpt,
  toArray,
} from "../optional";
import {
  getPassedSources,
  getSourcesForExpr,
  getSourcesForExprs,
  getSourcesForReferencedBindings,
  isGuardedReason,
  mapBodyParams,
  mapParamReasonToExpr,
  type Reason,
} from "../reasons";
import {
  getCanonicalExpr,
  getReferencedBindings,
  isRegisteredFnExtra,
  isScopeBoundFn,
  type Read,
  type ReferencedExtra,
} from "../references";
import {
  absentArg,
  callRuntime,
  type HTMLRuntimeHelpers,
  importRuntimeFeature,
} from "../runtime";
import { getPrefixedScopeAccessor, getScopeAccessor } from "../scope-accessor";
import {
  forEachParamGroup,
  getCallerParamGroupsAt,
  getDynamicTagContentClosures,
  getGuardedCallerGroupsAt,
  getParamReasonGroupIndex,
  getScopeIdIdentifier,
  isCallerParamAt,
  isKnownChild,
  isOptionalBranch,
  type ParamReasonGroup,
  type Section,
  sectionUtil,
} from "../sections";
import {
  closureWriteConditions,
  getClosureSubscribersId,
  getCreatedSetupId,
  getResumeRegistryId,
  getScopeProperties,
  shipsClosureScopes,
} from "../signals";
import type { Slot } from "../slots";
import { isRenderedContent, getBranchExprReasonUntil } from "../solve-reasons";
import {
  createSources,
  hasCallerParamSource,
  hasParamOrGlobalSource,
  type Sources,
  sourcesUtil,
  withSources,
} from "../sources";
import { createOutputSectionArray, createOutputSectionRecord } from "../state";
import { toSequenceExpression } from "../to-only-or-block";
import { toObjectProperty } from "../to-property-name";
import {
  andGuard,
  buildGroupMask,
  type CallerGroup,
  getGroupArgs,
  getGroupBit,
  getGroupCheck,
  getExprIfWritten,
  getPatchCheckBit,
  getWriteReason,
  type Group,
  type GroupCheck,
  isDynamicWriteGuard,
  isAlways,
  isEverWritten,
  ifEver,
  isNever,
  notGuard,
  getSectionWriteReason,
  getSlotWriteReason,
  orGuard,
  scopePageIdentifier,
  UNGATED,
} from "../write-guard";
import {
  isValueReference,
  getClientRendersParams,
  getEffectMount,
  hasUnguardedRender,
  hasCallerGroupsAt,
  getExprWriteGroups,
  getStateInitialValueSources,
  getWriteGroups,
  getReadSources,
  getReturnedContent,
  rendersNativeContent,
  getFillSources,
  getMaskGroups,
  isStatelessDynamicTagInput,
  intersectsClientState,
  type WriteGroups,
} from "./decisions";
import {
  addSources,
  setupFromClient,
  getCallerSelectedStructure,
  someFnValue,
  getCreatedSetup,
  getMixedSetupIntersection,
  getSetupSources,
  getFilledReferences,
  getPatchFill,
  getPatchFillBindings,
  getPatchFillKey,
  getPatchWrite,
  getRendererCallerSources,
  getRendererRead,
  getClosureReadSources,
  getUnfilledReadSources,
  getUnfilledSubscribedSources,
  getWriteHop,
  hasTagCallerParamAt,
  isInSection,
  isTemplateReturn,
  runsEffectOnPatch,
  patchCreatesOrComposes,
  getCallerGroupMembers,
  runsClosureByWrite,
  runsSubscribersByWrite,
  writesSeed,
} from "./refresh";
import { patchesBranchesAt } from "./structure";

// What a section's patch calls in `_scope`'s place: its client branch reports and a known
// child's writes; a filled reference writes where declared instead, a param's into `paramWrites`.
export function getPatchScopeCalls(
  section: Section,
  paramWrites: t.Statement[],
) {
  const scopeCalls: t.Expression[] = [];
  // Effect-read values need no client registration: the wire writes the accessor and
  // each effect runs again by register id on change.
  if (isKnownChild(section)) {
    forEach(section.bindings, (binding) => {
      if (!isFilledReference(binding)) {
        const write = buildLocalWrite(section, binding);
        if (write) scopeCalls.push(write);
      } else if (isSectionParam(binding) && !isNamedWhereHidden(binding)) {
        const write = buildLocalWrite(section, binding);
        if (write) paramWrites.push(t.expressionStatement(write));
      }
    });
  }
  return scopeCalls;
}

// A created scope runs the intersection by id. A caller-dependent render links
// at the call instead, where the group is known (recordIntersectionRenders).
export function getIntersectionSetupArgs(section: Section, ref: Intersection) {
  const setup = getCreatedSetup(section).get(ref);
  if (!setup) return [];
  if (hasUnguardedRender(section, getMixedSetupIntersection(ref, setup))) {
    importRuntimeFeature("patches/render");
  }
  return [t.stringLiteral(getCreatedSetupId(section, ref))];
}

// Effects the shell mounts, in resume order. Complete once the section's
// resume statements have been written.
export const shellEffects = createOutputSectionArray<string>();

// A render or an entry can mount the effect on creation. Only the rest
// belong to the shell. An entry may still re-run an effect on a live scope.
export function writeEffectEntry(
  section: Section,
  refs: ReferencedBindings,
  rendered: Intersection | undefined,
  id: string,
) {
  const mount = getEffectMount(section, refs, rendered);
  const reads = reduce(refs, addEffectSources);
  if (!reads) {
    if (!mount) shellEffects.push(section, id);
    return;
  }
  if (mount === "render") return [absentArg(0)];
  const queued = mount === "queued";
  // `_client_guard` keeps read order. Only the write guard merges sorted
  // sources, and one ungated read drops that guard.
  const written = every(reads, hasCallerGroupsAt, section)
    ? reduce(reads, addSources)
    : undefined;
  // A constant read still mounts the effect where a flush may create.
  const guard = reduce(
    written,
    queued ? addServerGuard : addFilledGuard,
    undefined,
    section,
  );
  // No call's patch writes what the effect reads.
  if (!rendered && guard && isNever(guard)) return;
  let clientGuard: t.Expression | undefined;
  if (!queued && some(reads, hasTagCallerParamAt, section)) {
    // A group the guard fills is no client group there.
    const group = written && getSoleCallerGroup(section, written);
    clientGuard = orCallerGroupGuards(
      section,
      undefined,
      "_client_guard",
      reads,
      new Set(group ? [group] : []),
    );
  }
  const entry =
    queued || (clientGuard && isAlways(clientGuard))
      ? t.numericLiteral(2)
      : clientGuard
        ? t.conditionalExpression(
            clientGuard,
            t.numericLiteral(2),
            t.numericLiteral(1),
          )
        : undefined;
  return [entry ? andGuard(guard, entry) : guard || t.numericLiteral(1)];
}

// What an effect's entry re-runs it on, as hops from its section, where some call's
// patch fills it: its registration names them (`_script_patch`), as a function's do.
export function getEffectReads(section: Section, refs: ReferencedBindings) {
  const hops = reduce(refs, addEffectHop, undefined, section);
  return hops && [...hops].join(" ");
}

function addEffectHop(
  hops: Set<string> | undefined,
  binding: Binding,
  section: Section,
) {
  const root = binding.canonical;
  if (
    runsEffectOnPatch(binding) &&
    getCallerGroupBit(section, "_filled_guard", root.sources) !== 0
  ) {
    (hops ||= new Set()).add(getWriteHop(section, root)!);
  }
  return hops;
}

function addEffectSources(list: Opt<Sources>, binding: Binding) {
  return runsEffectOnPatch(binding)
    ? push(list, binding.canonical.sources!)
    : list;
}

function addServerGuard(
  guard: t.Expression | undefined,
  sources: Sources,
  section: Section,
) {
  return orGuard(
    guard,
    getCallerGroupGuard(section, "_server_guard", sources)!,
  );
}

function addFilledGuard(
  guard: t.Expression | undefined,
  sources: Sources,
  section: Section,
) {
  return orGuard(
    guard,
    getCallerGroupGuard(section, "_filled_guard", sources)!,
  );
}

// Each controlled `<let>`'s handler, which a patch's fill reads whether or not
// it serializes.
export const getLetChanges = createOutputSectionRecord<
  Map<Binding, t.Expression>
>(() => new Map());

// A dynamic tag's name, read by a patch before any group test (its client branches, a lazy
// module to wait for): where it computes on what the client renders alone, it picks none.
export function guardClientTagName(name: t.Expression) {
  const { extra } = name;
  if (
    extra &&
    (isComputed(extra) || some(getReferencedBindings(extra), isComputedValue))
  ) {
    const guard = getClientRendersGuard(
      getCanonicalExpr(extra).section,
      getReferencedBindings(extra),
      getSourcesForExpr(extra),
    );
    // A falsy name renders no tag, as a missing one does.
    if (guard) return t.conditionalExpression(guard, t.numericLiteral(0), name);
  }
  return name;
}

// A value its template computes, read through what derives or takes it apart (a `<const>`).
function isComputedValue(binding: Binding | undefined) {
  for (; binding; binding = binding.aliasOf) {
    if (some(binding.derivedFrom || undefined, isComputed)) return true;
  }
  return false;
}

// An expression that computes on what it reads, not a value as declared or passed.
function isComputed(extra: t.NodeExtra) {
  return !isValueReference(extra);
}

// On where the client renders a read in `section` of `bindings` alone: its callers'
// answer (`_client_renders`) for the params they derive from.
function getClientRendersGuard(
  section: Section | undefined,
  bindings: ReferencedBindings,
  sources: Sources | undefined,
) {
  const params = section && bindings && getClientRendersParams(sources);
  return (
    params &&
    ifEver(
      getCallerGroupGuard(
        section,
        "_client_renders",
        createSources(undefined, params),
      ),
    )
  );
}

// A section's patch entries beside its resume data: the setup a created scope
// gets, and the intersection renders, an effect's in its `_script`.
export function writePatchResumeStatements(
  section: Section,
  body: t.Statement[],
  paramWrites: t.Statement[],
  renderScripts: Map<Intersection, (t.Expression | undefined)[][]>,
) {
  const pendingProperties = getScopeProperties(section);
  // A branch param writes as its body starts, a local once it exists.
  if (!isKnownChild(section)) {
    forEach(section.bindings, pushParamWrite, paramWrites);
  }
  // Beside fills: a created scope's seeds and filled intersection members' slot writes.
  forEach(section.bindings, (binding) => {
    const seeds = writesSeed(binding);
    // A seed writes a group-gated value only where the group is the client's, as
    // plain's document would; client state always, since no later patch writes it.
    const reason =
      seeds &&
      !binding.sources?.state &&
      mapBodyParams(section, getWriteReason(binding));
    // In place where an intersection the patch writes runs on the client (another
    // member is the client's).
    const { filledMembers } = getPatchFill(binding);
    const inPlace =
      filledMembers &&
      orCallerGroupGuards(section, undefined, "_client_guard", filledMembers);
    const entry = seeds
      ? andGuard(
          // A seed would make the caller's first signal see an unchanged value.
          // For state, the initial value determines which caller groups supply it.
          getCallerGroupGuard(
            section,
            "_filled_guard",
            getStateInitialValueSources(binding.sources?.state) ||
              binding.sources,
          ),
          andGuard(
            reason &&
              isDynamicWriteGuard(section, reason) &&
              (getCallerGroupGuard(section, "_unfilled_if", reason) ||
                getGroupCheck(section, UNGATED, "_unfilled_if")),
            buildPatchWrite(
              section,
              binding,
              getPatchKey().Write,
              t.numericLiteral(1),
            ),
          ),
        )
      : inPlace &&
        andGuard(
          inPlace,
          buildPatchWrite(section, binding, getPatchKey().Write),
        );
    if (entry && !isNever(entry)) body.push(t.expressionStatement(entry));
  });

  // An enclosing scope's constant client code here reads ships only for a client group, and a
  // created scope gets it from no other channel: written there where this scope renders unpatched.
  forEach(section.referencedClosures, (closure) => {
    if (writesConstantClosure(section, closure)) {
      const client = getCallerGroupGuard(
        closure.section,
        "_client_guard",
        getWriteReason(closure),
      );
      body.push(
        t.expressionStatement(
          andGuard(
            client && notGuard(client),
            andGuard(
              callRuntime("_unfilled_if"),
              buildPatchWrite(closure.section, closure, getPatchKey().Write),
            ),
          ),
        ),
      );
    }
  });

  // A closure over a patch-written slot (a value or a function with filled references' new bind)
  // the client renders re-runs on a live scope once marked: no node reaches it.
  forEach(section.bindings, (binding) => {
    const { sources } = binding;
    forEach(binding.closureSections, (closureSection) => {
      if (
        runsClosureByWrite(binding, closureSection) &&
        getCallerGroupBit(section, "_filled_guard", sources) !== 0
      ) {
        body.push(
          t.expressionStatement(
            andGuard(
              getCallerGroupGuard(section, "_filled_guard", sources),
              andGuard(
                orCallerGroupGuards(
                  section,
                  undefined,
                  "_client_guard",
                  // A call may hand the client param-selected structure.
                  fromIter(
                    getCallerSelectedStructure(binding, closureSection) || [],
                  ),
                ),
                callRuntime(
                  "_patch_render",
                  getScopeIdIdentifier(section),
                  t.stringLiteral(
                    getResumeRegistryId(closureSection, binding, "setup"),
                  ),
                  getReads(section, [binding], "_filled_guard", sources),
                ),
              ),
            ),
          ),
        );
      }
    });
  });

  // The setup a flush names: a created or composed scope's where the client contributes
  // the group, a subscriber, and on any scope a filled intersection's render.
  for (const [ref, setup] of getCreatedSetup(section)) {
    if (Array.isArray(ref)) {
      if (setup.setup === "mixed") {
        // A mixed intersection re-renders as its members change, by its group where params decide.
        const renderId = t.stringLiteral(
          getResumeRegistryId(section, ref, "setup"),
        );
        const reads =
          getReads(section, toArray(ref, toCanonical), "_filled_guard") ||
          absentArg(0);
        const sources = getSourcesForReferencedBindings(ref);
        const groupArgs = getRootGroupArgs(section, sources);
        // Sends the render only where some member isn't passed from a `<let>`: one that is reaches
        // the created scope by its own signal, which renders the intersection there.
        const members = getCallerGroupMembers(section, ref);
        const unsignalled = members && getUnsignalledGuard(section, members);
        // The intersection's effects ship their entries only where the render doesn't run
        // them: the first takes the render, the rest run where it shipped none.
        const [script, ...scripts] = renderScripts.get(ref) || [];
        const rendered =
          script &&
          callRuntime(
            "_script",
            ...script,
            reads,
            andGuard(unsignalled, renderId),
            ...groupArgs,
          );
        const render = rendered
          ? scripts.length
            ? t.logicalExpression(
                "||",
                rendered,
                toSequenceExpression(scripts.map(buildScriptCall)),
              )
            : rendered
          : ifEver(
              andGuard(
                unsignalled,
                callRuntime(
                  "_patch_render",
                  getScopeIdIdentifier(section),
                  renderId,
                  reads,
                  ...groupArgs,
                ),
              ),
            );
        if (render) body.push(t.expressionStatement(render));
      } else if (setup.setup === "client") {
        body.push(
          t.expressionStatement(
            buildClientSetup(
              section,
              getSetupSources(ref),
              getCreatedSetupId(section, ref),
            ),
          ),
        );
      }
    } else if (setup.subscribe) {
      // A closure of `$global` alone ships no set, so a page's scope subscribes as it resumes.
      const resumes = !shipsClosureScopes(ref);
      const subscribe = callRuntime(
        "_patch_subscribe",
        getScopeIdIdentifier(section),
        t.stringLiteral(getResumeRegistryId(section, ref, "subscribe")),
        (setup.subscribe === "render"
          ? t.numericLiteral(1)
          : setup.subscribe === "client" &&
            getCallerGroupGuard(section, "_client_guard", ref.sources)) ||
          (resumes && absentArg(0)),
        resumes && t.numericLiteral(1),
      );
      // A created subscriber enters its owner's set where no patch fills its reads of the closure,
      // rendering at once as its setup says, else resuming where the client or a walk may notify it.
      let notified =
        setup.subscribe === "resume" &&
        getCallerGroupGuard(section, "_client_guard", ref.sources);
      if (notified && runsSubscribersByWrite(ref, section)) {
        // A walk runs where a call hands the client the structure around it (its guard's).
        const structure = getCallerSelectedStructure(ref, section);
        notified =
          structure &&
          orCallerGroupGuards(
            section,
            notified,
            "_client_guard",
            fromIter(structure),
          );
      }
      const subscribed =
        setup.subscribe === "resume"
          ? ifEver(andGuard(notified, subscribe))
          : subscribe;
      if (subscribed) {
        body.push(
          t.expressionStatement(
            t.logicalExpression(
              "&&",
              // By the reads' caller groups, as a document's; with none, only unpatched structure, as
              // for a closure of `$global` alone, whose reads a patch renders everywhere else.
              callRuntime(
                "_unfilled_if",
                ...getRootGroupArgs(
                  section,
                  ref.sources!.param && getClosureReadSources(ref, section),
                ),
              ),
              subscribed,
            ),
          ),
        );
      }
    } else if (setupFromClient(section, ref, setup.setup)) {
      body.push(
        t.expressionStatement(
          buildClientSetup(
            section,
            getSetupSources(ref),
            getCreatedSetupId(section, ref),
          ),
        ),
      );
    }
  }

  // A `<return>` handler's slot holds its bind (`buildReturnChangeBind`), which
  // returns the handler: hoisted, a patch render binds it too.
  const change = pendingProperties.get(getAccessorProp().TagVariableChange);
  if (change) {
    const local = generateUidIdentifier("valueChange");
    body.push(
      t.variableDeclaration("const", [
        t.variableDeclarator(local, change.expression),
      ]),
    );
    change.expression = local;
  }

  // A `<let>`'s fill, with a controlled one's handler hoisted where it serializes so its
  // scope slot, fill and bind share one read.
  forEach(getPatchFillBindings(section), (binding) => {
    let change = getLetChanges(section).get(binding);
    const accessor =
      change &&
      getPrefixedScopeAccessor(binding, getAccessorPrefix().TagVariableChange);
    const property = accessor && pendingProperties.get(accessor);
    if (property) {
      const local = generateUidIdentifier(binding.name + "Change");
      body.push(
        t.variableDeclaration("const", [t.variableDeclarator(local, change!)]),
      );
      property.expression = change = local;
    }
    const fill = buildLetFill(section, binding, change);
    if (fill) body.push(t.expressionStatement(fill));
    // A handler binds where it serializes, a param-sourced one only where its group
    // updates from the server. One whose `<let>` reads client state is the client's: its
    // controller's render sets it on a created scope, and only state of its own section,
    // which a created scope has no render for, binds there, as a seed (only where created).
    const clientState = getSourcesForExpr(
      binding.derivedFrom as t.NodeExtra,
    )?.state;
    if (property && (!clientState || some(clientState, isInSection, section))) {
      body.push(
        t.expressionStatement(
          callRuntime(
            "_patch_bind",
            getScopeIdIdentifier(section),
            t.stringLiteral(getPatchKey().Write + accessor),
            t.cloneNode(change!),
            ...getRootGroupArgs(section, property.reason, !!clientState),
          ),
        ),
      );
    }
  });
}

function pushParamWrite(binding: Binding, paramWrites: t.Statement[]) {
  if (
    isSectionParam(binding) &&
    !isNamedWhereHidden(binding) &&
    !hasClientBranchGuard(binding)
  ) {
    const write = buildDeclarationWrite(binding);
    if (write) paramWrites.push(t.expressionStatement(write));
  }
}

function buildScriptCall(args: (t.Expression | undefined)[]) {
  return callRuntime("_script", ...args);
}

// A `<let>`'s fill: in place where a controlled one's handler (`change`) is set and its value's
// group fills, else (an uncontrolled one's too) only where a flush creates its scope.
function buildLetFill(
  section: Section,
  binding: Binding,
  change: t.Expression | undefined,
) {
  const scopeId = getScopeIdIdentifier(section);
  const id = t.stringLiteral(getPatchFillKey(binding));
  if (change) {
    const sources = binding.initialValueSources;
    return callRuntime(
      "_patch_let",
      scopeId,
      id,
      getDeclaredBindingExpression(binding),
      t.cloneNode(change),
      ...getRootGroupArgs(section, sources, !sources),
    );
  }
  const guard = getCallerGroupGuard(
    section,
    "_filled_guard",
    getStateInitialValueSources(binding),
  );
  // None where no call's patch fills the initial value.
  return (
    !(guard && isNever(guard)) &&
    andGuard(
      guard,
      callRuntime("_patch_let", scopeId, id, buildReadValue(binding)),
    )
  );
}

// What client code reads of a `<let>`: the value where read whole, else each member
// read, as plain writes them.
function buildReadValue(binding: Binding): t.Expression {
  return binding.reads || binding.aliases
    ? getDeclaredBindingExpression(binding)
    : t.objectExpression(
        binding.propertyAliases
          ? Array.from(binding.propertyAliases, buildReadMember)
          : [],
      );
}

function buildReadMember([name, member]: [string, Binding]) {
  return toObjectProperty(name, buildReadValue(member));
}

// The writes a declared value makes once it exists, and those of the members
// read through it that no name declares.
export function pushDeclarationWrites(
  statements: t.Statement[],
  binding: Binding,
) {
  const write =
    !hasClientBranchGuard(binding) && buildDeclarationWrite(binding);
  if (write) statements.push(t.expressionStatement(write));
  if (binding.propertyAliases) {
    for (const alias of binding.propertyAliases.values()) {
      if (!alias.declared) pushDeclarationWrites(statements, alias);
    }
  }
}

// A param read through a name declared where what that name reads from is
// hidden: the name exists only from its tag on.
function isNamedWhereHidden(binding: Binding) {
  const named = getNearestDeclared(binding);
  return !!named?.aliasOf && !!getNearestDeclared(named.aliasOf);
}

// The write where a value is declared: a branch local's, or a known child's filled
// reference's (its other values write in `_scope`'s place).
function buildDeclarationWrite(binding: Binding) {
  const { section } = binding;
  return (
    (!isKnownChild(section) || isFilledReference(binding)) &&
    buildLocalWrite(section, binding)
  );
}

// The marked write of a value a patch writes, gated like the root's writes: none where
// its guards fold to never, decided before either guard is built.
function buildLocalWrite(section: Section, binding: Binding) {
  if (
    !getPatchWrite(binding) ||
    getCallerGroupBit(section, "_filled_guard", binding.sources) === 0
  ) {
    return;
  }
  const write = getUnfilledPatchWrite(section, binding);
  return (
    write &&
    andGuard(
      getCallerGroupGuard(section, "_filled_guard", binding.sources),
      write,
    )
  );
}

// An absent branch gets the value on its first patch unless a caller
// can render it or the value only seeds a fresh scope.
export function getPatchClosureCondition(
  binding: Binding,
  branch: Section,
  set: t.Identifier,
) {
  const { section } = binding;
  if (
    !isKnownChild(section) ||
    isFilledReference(binding) ||
    !patchesBranchesAt(branch.branch!.tag.nodeBinding)
  )
    return;
  const reason = mapBodyParams(section, getWriteReason(binding));
  if (!reason || isDynamicWriteGuard(section, reason)) return;
  const seed = getConstantSetup(section, binding);
  if (!seed || isAlways(seed)) return;
  const client =
    getCallerGroupGuard(
      section,
      "_unfilled_if",
      getFillSources(branch.branchExpr),
    ) || callRuntime("_unfilled_if");
  return orGuard(orGuard(seed, client), set);
}

// A value a patch fills every client read of: a page ships it for the
// client-sourced groups, or where its scope renders under unpatched structure.
export function getExprIfUnfilled(
  section: Section,
  slot: Slot & { owner: Binding },
  expr: t.Expression,
  within: Reason | undefined,
) {
  const reason = getSlotWriteReason(slot);
  const structure = getUnfilledReadSources(slot.owner);
  const ownReason = mapBodyParams(section, reason);
  if (structure === false || !isDynamicWriteGuard(section, ownReason)) return;
  const unfilled = andGuard(
    getUnfilledGuard(section, ownReason, structure),
    expr,
  );
  // A caller param past the write reason's leaves a read unfilled only where main writes it,
  // which the scope's own write may already test (`within`).
  return some(structure, (sources) =>
    some(
      sources.param,
      (param) =>
        isCallerParamAt(param, section) &&
        !bindingUtil.has(ownReason.param, param),
    ),
  )
    ? getExprIfWritten(section, reason, unfilled, within, slot)
    : unfilled;
}

// A closure's scope set, which ships only where an unfilled read subscribes. Its slot's
// write tests the reason, so the set takes the unfilled guard alone.
export function getClosureScopesIfWritten(
  closure: Binding,
  reason: Reason | undefined,
  expr: t.Expression,
) {
  const { section } = closure;
  const structure = getUnfilledSubscribedSources(closure);
  const ownReason = mapBodyParams(section, reason);
  if (structure === false || !isDynamicWriteGuard(section, ownReason)) return;
  return andGuard(getUnfilledGuard(section, ownReason, structure), expr);
}

// An `<await>` or `<try>` body every patch page renders, so it pairs without creating;
// the server drops the elision at render where a branch encloses.
export function alwaysPairs(bodySection: Section) {
  if (!getSectionWriteReason(bodySection)) return false;
  for (let s: Section | undefined = bodySection; s; s = s.parent) {
    if (isOptionalBranch(s) || s.boundaryContent) return false;
    // A content section can materialize at any consumer (or none), so nothing
    // below it is provably live and unique on every page.
    if (s !== bodySection && !s.branch && s.parent) return false;
  }
  return true;
}

// A value's patch write under `key` (`MarkedWrite` where entries read its change mark);
// a `setup` applies it only to a scope the flush creates.
function buildPatchWrite(
  section: Section,
  binding: Binding,
  key: string,
  setup?: t.Expression,
) {
  return callRuntime(
    "_patch_write",
    getScopeIdIdentifier(section),
    t.stringLiteral(key + getScopeAccessor(binding)),
    getDeclaredBindingExpression(binding),
    setup,
  );
}

// A `<return>` handler binds where its sources' owner is the server; a
// state-sourced one is the client's, so only a created scope takes it.
export function buildReturnChangeBind(
  section: Section,
  handler: t.Expression,
  extra: t.NodeExtra,
) {
  // Every created scope's setup of what the handler reads sets it.
  const refs = getReferencedBindings(extra);
  if (refs && getCreatedSetup(section).get(refs)?.setup === "always") {
    return handler;
  }
  const sources = getFillSources(extra);
  return callRuntime(
    "_patch_bind",
    getScopeIdIdentifier(section),
    t.stringLiteral(getPatchKey().Write + getAccessorProp().TagVariableChange),
    handler,
    ...getRootGroupArgs(section, sources, !sources || !!sources.state),
  );
}

// A text-only body's patch write is its escape call, with the patch's arguments
// after main's: it renders the whole text, so the entry carries it once.
export function buildPatchTextContent(
  section: Section,
  nodeBinding: Binding,
  text: t.Expression,
  escape: HTMLRuntimeHelpers,
  extra: t.NodeExtra,
) {
  return callRuntime(
    escape,
    text,
    getScopeIdIdentifier(section),
    t.stringLiteral(getPatchKey().TextContent + getScopeAccessor(nodeBinding)),
    ...getPatchHoleGroupArgs(section, extra),
  );
}

// A created scope runs the setup where the client contributes the sources'
// groups.
function buildClientSetup(
  section: Section,
  sources: Sources | undefined,
  initId: string,
) {
  return andGuard(
    getCallerGroupGuard(section, "_client_guard", sources),
    callRuntime(
      "_patch_render",
      getScopeIdIdentifier(section),
      t.stringLiteral(initId),
    ),
  );
}

// Where some member is fed by no client code (a constant or the server alone), so
// arrives by no signal; none (always) where one has no caller group.
function getUnsignalledGuard(section: Section, members: Binding[]) {
  let guard: t.Expression | undefined;
  for (const member of members) {
    const client = getCallerGroupGuard(
      section,
      "_client_guard",
      member.sources,
    );
    if (!client) return;
    guard = orGuard(guard, notGuard(client));
  }
  return guard;
}

// Group args for a hole whose helper shares main's name: one with no group
// passes the server's group `0`, since main's calls pass none.
export function getPatchHoleGroupArgs(section: Section, extra: t.NodeExtra) {
  const groupArgs = getExprRootGroupArgs(section, extra);
  return groupArgs.length ? groupArgs : getOwnGroupArgs(UNGATED);
}

// A group's own check args: a param group's section reason and index; the ungated group's
// server constant, as group `0`.
function getOwnGroupArgs(group: Group): [t.Expression, t.Expression] {
  return group === UNGATED
    ? [
        buildGroupMask([{ value: UpdatesFrom.Server, names: "" }])!,
        t.numericLiteral(0),
      ]
    : getGroupArgs(...group);
}

// Group args for an expression's write in `section`; a value fixed for the
// scope's lifetime (constant, `<id>`, `<define>`) only seeds a created scope.
export function getExprRootGroupArgs(
  section: Section,
  extra: t.NodeExtra,
): t.Expression[] {
  const returned =
    (extra.nodeBinding?.branchBodies || rendersNativeContent(extra)) &&
    getReturnGroup(section, getReadSources(extra));
  if (returned)
    return [
      buildGroupMask([{ value: returned, names: "" }])!,
      t.numericLiteral(0),
    ];
  return buildWriteGroupArgs(section, getExprWriteGroups(section, extra));
}

// The group args a dynamic tag's renderer changes by, where its name renders
// one value unchanged, if not the tag's: a handed name's caller group or fixed.
export function getRendererGroupArgs(
  section: Section,
  extra: t.NodeExtra,
  [mask, group]: t.Expression[],
) {
  const renderer = getRendererRead(extra);
  const args =
    renderer &&
    getRootGroupArgs(
      section,
      getRendererCallerSources(extra),
      !renderer.binding.sources,
    );
  if (!args?.length) return [];
  // The renderer's group first: its mask defaults to the tag's.
  const sameMask = t.isNodesEquivalent(args[0], mask);
  return sameMask
    ? t.isNodesEquivalent(args[1], group)
      ? []
      : [args[1]]
    : [args[1], args[0]];
}

// A patch writer's trailing `[mask, groupIdx]` group args, or `[]` when
// a write in `section` gates on no group of the sources' params.
function getRootGroupArgs(
  section: Section,
  sources: Sources | undefined,
  stable?: boolean,
) {
  return buildWriteGroupArgs(section, getWriteGroups(section, sources, stable));
}

// A write's group args: one caller group's own, else one mask composing them, as a call
// site does (a `<define>` body's beside its template's, the ungated group's server bit).
function buildWriteGroupArgs(
  section: Section,
  write: WriteGroups | undefined,
): [t.Expression, t.Expression] | [] {
  if (!write) return [];
  const { groups } = write;
  // Never changes: the write only seeds a created scope.
  if (!groups.length) return [t.numericLiteral(0), t.numericLiteral(0)];
  if (groups.length === 1 && !write.seed) return getOwnGroupArgs(groups[0]);
  return [
    buildGroupMask([
      {
        value: buildWriteGroupValue(section, write),
        names: getDebugNames(write.params),
      },
    ])!,
    t.numericLiteral(0),
  ];
}

// A composed mask's value: its groups' bits or'd, the ungated group's the server's, or a
// seed's client bit alone (one group's is its client guard, shared as a guard is).
function buildWriteGroupValue(section: Section, { groups, seed }: WriteGroups) {
  if (!seed) return buildGroupsValue(groups, section);
  if (groups.length === 1) {
    const client = getGroupCheck(section, groups[0], "_client_guard");
    // A folded check packs into the mask as the constant it is.
    return client.type === "NumericLiteral" ? client.value : client;
  }
  return t.binaryExpression(
    "&",
    buildComposedGroupValue(groups, section),
    t.numericLiteral(UpdatesFrom.Client),
  );
}

// The 2-bit value groups pass together where every call passes each as a constant;
// undefined where one composes at render.
function getGroupsConstant(groups: Group[]) {
  let bits = 0;
  for (const group of groups) {
    const value = getGroupBit(group, "_updates_from");
    if (value === undefined) return;
    bits |= value;
  }
  return bits;
}

// The same as a mask value, as `section` writes it: what a child's mask composes for them, a
// constant group folded into its bits, the rest read at render.
function buildGroupsValue(groups: Group[], section: Section) {
  let bits = 0;
  let composed: t.Expression | undefined;
  for (const group of groups) {
    const value = getGroupBit(group, "_updates_from");
    if (value !== undefined) bits |= value;
    else {
      composed = orMaskValue(
        composed,
        getGroupCheck(section, group, "_updates_from"),
      );
    }
  }
  if (!composed) return bits;
  return bits
    ? t.binaryExpression("|", t.numericLiteral(bits), composed)
    : composed;
}

// The groups' bits or'd at render.
function buildComposedGroupValue(groups: Group[], section: Section) {
  let value: t.Expression | undefined;
  for (const group of groups) {
    value = orMaskValue(value, getGroupCheck(section, group, "_updates_from"));
  }
  return value!;
}

function orMaskValue(value: t.Expression | undefined, bits: t.Expression) {
  return value ? t.binaryExpression("|", value, bits) : bits;
}

// The same test as a guard expression (`_filled_guard` for fills and effect
// writes), or undefined when no caller group gates a write in `section`.
export function getCallerGroupGuard(
  section: Section,
  check: GroupCheck,
  sources: Sources | undefined,
) {
  const write = getWriteGroups(section, sources);
  if (!write) return;
  // A constant mask decides the check, as a constant group does.
  const value = getGroupsConstant(write.groups);
  const bit = getConstantBit(check, value);
  if (bit !== undefined) return t.numericLiteral(bit);
  // One caller group's check is shared, as a write guard is, and a mask of the server's
  // constant alone is the ungated group's.
  if (write.groups.length === 1) {
    return getGroupCheck(section, write.groups[0], check);
  }
  if (value === UpdatesFrom.Server) {
    return getGroupCheck(section, UNGATED, check);
  }
  return callRuntime(check, ...buildWriteGroupArgs(section, write));
}

// Whether a created scope of `section` writes an enclosing constant: its client code reads it, not
// every caller group is the client's, and a patch creates it apart from the scope whose seed holds it.
export function writesConstantClosure(section: Section, closure: Binding) {
  const reason = getWriteReason(closure);
  if (
    closure.sources ||
    closure.type === BindingType.dom ||
    !patchCreatesOrComposes(section) ||
    !isEverWritten(closure.section, reason) ||
    !isDynamicWriteGuard(closure.section, reason) ||
    (writesSeed(closure) && !getBranchExprReasonUntil(section, closure.section))
  ) {
    return false;
  }
  const write = getWriteGroups(closure.section, reason);
  return (
    !write ||
    getConstantBit("_client_guard", getGroupsConstant(write.groups)) !== 1
  );
}

// What `getCallerGroupGuard` folds to, without building it: `1` where no caller group
// gates the write, so a guard deciding a never is asked before what it guards is built.
export function getCallerGroupBit(
  section: Section,
  check: GroupCheck,
  sources: Sources | undefined,
) {
  const write = getWriteGroups(section, sources);
  return write ? getConstantBit(check, getGroupsConstant(write.groups)) : 1;
}

function getConstantBit(check: GroupCheck, value: number | undefined) {
  return value === undefined ? undefined : getPatchCheckBit(check, value);
}

function getReturnGroup(section: Section, sources: Sources | undefined) {
  const binding = getReturnedContent(sources);
  if (binding) {
    const value = callRuntime(
      "_return_source",
      getDeclaredBindingExpression(binding),
    );
    const groups = getMaskGroups(section, sources);
    return groups.length
      ? orMaskValue(value, buildComposedGroupValue(groups, section))
      : value;
  }
}

// The instance's sources mask (2 bits per group at `1 + 2i`; keyed when
// dynamic), or undefined when the all-server default is equivalent.
export function buildGroupMaskExpr(
  section: Section,
  tag: t.MarkoTag,
  groups: ParamGroupSources[],
): t.Expression | undefined {
  const values = groups.map(({ sources, exprs, params }) => {
    if (sources?.state && some(params, isRenderedContent)) {
      const returned = getReturnGroup(section, sources);
      if (returned) return returned;
    }
    const value = getGroupSourcesValue(section, sources, buildGroupsValue);
    if (
      !exprs ||
      !every(exprs, isScopeBound, tag) ||
      passesOneValue(section, sources, exprs)
    ) {
      return value;
    }
    const patchValue = getPatchGroupValue(
      section,
      sources,
      exprs,
      buildGroupsValue,
    );
    return t.conditionalExpression(
      scopePageIdentifier(section.program),
      typeof value === "number" ? t.numericLiteral(value) : value,
      typeof patchValue === "number"
        ? t.numericLiteral(patchValue)
        : patchValue,
    );
  });
  if (values.every(isServerOnly)) return;
  return buildGroupMask(
    values.map((value, i) => ({
      value,
      names: getDebugNames(groups[i].params),
    })),
  );
}

// Where a patch call's child group updates from, where every render passes a constant.
// A merged input is scope-bound by its tag's attributes, which only its node holds.
export function getCallUpdatesFrom(
  call: KnownTagExtra,
  group: ParamReasonGroup,
) {
  const exprs = mapParamReasonToExpr(call.knownExprs!, group);
  if (includes(exprs, call)) return;
  const section = call.childScopeBinding.section;
  const sources = getPassedSources(exprs);
  if (
    !exprs ||
    !every(exprs, isRegisteredFnExtra) ||
    passesOneValue(section, sources, exprs)
  ) {
    return getGroupSourcesValue(section, sources, getGroupsConstant);
  }
}

// A function its scope registers, or the tag's own merged expression where each
// attribute is one, it passes no attribute tag, and the child only calls into it.
function isScopeBound(expr: t.NodeExtra, tag: t.MarkoTag) {
  return "knownExprs" in expr
    ? !tag.attributeTags.length &&
        every(expr.derives, isInvokeOnlyBinding) &&
        tag.attributes.every(isRegisteredFnAttr)
    : isRegisteredFnExtra(expr);
}

// A group's value from its call site's sources: state's, the server's, or none for a
// constant; its callers' groups `combine` with them.
function getGroupSourcesValue<R>(
  section: Section,
  sources: Sources | undefined,
  combine: (groups: Group[], section: Section) => R,
) {
  if (sources?.state) {
    return hasParamOrGlobalSource(sources)
      ? UpdatesFrom.Client | UpdatesFrom.Server
      : UpdatesFrom.Client;
  }
  // Params this section's callers pass compose their groups' bits, beside the ungated group's.
  const groups = getMaskGroups(section, sources);
  if (groups.length) return combine(groups, section);
  // Param or `$global` sources none a caller passes: no caller gates the group, so its
  // mask is fixed and a patch writes it.
  return hasParamOrGlobalSource(sources) && !hasCallerParamSource(sources)
    ? UpdatesFrom.Server
    : 0;
}

// A function its scope registers changes on a patch as the client makes it anew, on a change
// of state it references, and as a patch binds it anew (its filled references); else never.
function getPatchGroupValue<R>(
  section: Section,
  sources: Sources | undefined,
  exprs: Opt<t.NodeExtra>,
  combine: (groups: Group[], section: Section) => R,
) {
  // Without what its body reads, which the group's `sources` hold: state it reads
  // only when invoked makes no function anew.
  const state = getSourcesForExprs(exprs)?.state;
  if (some(exprs, passesFilledReferences)) {
    return getGroupSourcesValue(
      section,
      withSources(sources!, state, sources!.param),
      combine,
    );
  }
  return state ? UpdatesFrom.Client : 0;
}

// Whether a scope-bound group passes one value on page and patch renders: the same
// sources, or the same constant.
function passesOneValue(
  section: Section,
  sources: Sources | undefined,
  exprs: Opt<t.NodeExtra>,
) {
  if (!sources?.state && some(exprs, passesFilledReferences)) return true;
  const value = getGroupSourcesValue(section, sources, getGroupsConstant);
  return (
    value !== undefined &&
    value === getPatchGroupValue(section, sources, exprs, getGroupsConstant)
  );
}

// The server alone contributes the group, as the all-server default says.
function isServerOnly(value: number | t.Expression) {
  return value === UpdatesFrom.Server;
}

// A registered function the call passes, with filled references (a patch binds it).
function passesFilledReferences(extra: t.NodeExtra) {
  return isRegisteredFnExtra(extra) && !!getFilledReferences(extra);
}

function isRegisteredFnAttr(attr: t.MarkoAttribute | t.MarkoSpreadAttribute) {
  return isRegisteredFnExtra(attr.value.extra);
}

// Each caller group a write in `section` gates on, its `check` once, or'd
// onto `guard`, which already checks the groups in `checked`.
function orCallerGroupGuards(
  section: Section,
  guard: t.Expression | undefined,
  check: GroupCheck,
  list: Opt<Sources>,
  checked = new Set<ParamReasonGroup>(),
) {
  return orGroupChecks(
    section,
    guard,
    check,
    getCallerGroups(section, list, checked),
  );
}

// Each group's check or-ed onto `guard`: `1`, with none of them built, where one
// always holds.
function orGroupChecks(
  section: Section,
  guard: t.Expression | undefined,
  check: GroupCheck,
  groups: Group[],
) {
  for (const group of groups) {
    if (getGroupBit(group, check) === 1) return t.numericLiteral(1);
  }
  let expr = guard;
  for (const group of groups) {
    expr = orGuard(expr, getGroupCheck(section, group, check));
  }
  return expr;
}

// Each caller group a write in `section` gates on, once: `seen` collects them by their
// section's own list entry, as one may be reached through several sets.
function getCallerGroups(
  section: Section,
  list: Opt<Sources>,
  seen: Set<ParamReasonGroup>,
) {
  const groups: CallerGroup[] = [];
  forEach(list, (sources) => {
    for (const [paramSection, group] of getGuardedCallerGroupsAt(
      sources,
      section,
    )) {
      const index = getParamReasonGroupIndex(paramSection, group);
      const key = paramSection.paramReasonGroups![index];
      if (!seen.has(key)) {
        seen.add(key);
        groups.push([paramSection, group]);
      }
    }
  });
  return groups;
}

// Where a value a patch fills is still read unfilled: a client-sourced group,
// or (the ungated group, a server-only source) a scope under unpatched structure.
function getUnfilledGuard(
  section: Section,
  reason: Sources & { state: undefined },
  structure: SortedOpt<Sources>,
) {
  // Each group once, keyed by its section's own list entry: param-selected
  // structure may gate on one the params already name.
  const checked = new Set<ParamReasonGroup>();
  const groups: CallerGroup[] = [];
  forEachParamGroup(reason.param, (paramSection, group) => {
    const index = getParamReasonGroupIndex(paramSection, group);
    checked.add(paramSection.paramReasonGroups![index]);
    groups.push([paramSection, group]);
  });
  const wider = getCallerGroups(section, structure, checked);
  // A structure group holding a params group of its section gets the client bit, or any
  // bit, wherever the params group does, so its check implies the params group's.
  const unfilled: Group[] = groups.filter(
    ([paramSection, params]) =>
      !wider.some(
        ([groupSection, group]) =>
          groupSection === paramSection &&
          bindingUtil.isSuperset(group, params),
      ),
  );
  unfilled.push(...wider);
  if (reason.global) unfilled.push(UNGATED);
  return orGroupChecks(section, undefined, "_unfilled_if", unfilled)!;
}

// Where content is live on the client: `true` where something renders it
// unconditionally (a `@catch` or `@placeholder` may, at any time).
function getClientBranchGuard(section: Section, contents: Opt<Section>) {
  let guard: t.Expression | undefined;
  const clientGroups = new Set<ParamReasonGroup>();
  forEach(contents, (content) => {
    const id = getResumeRegistryId(content, "content");
    const check = callRuntime(
      "_client_branch_if",
      t.stringLiteral(id),
      getScopeIdIdentifier(section),
    );
    guard = orGuard(guard, check);
    // Live too where what picks it updates from the client, which a patch never
    // sees: each group once.
    const reason = content.rendererReason;
    if (reason && isDynamicWriteGuard(section, reason)) {
      guard = orCallerGroupGuards(
        section,
        guard,
        "_client_guard",
        reason,
        clientGroups,
      );
    }
  });
  return guard;
}

// A patch writes a value where main serializes it: where client code may read it
// after resume (its write reason), a guarded one where no patch fills its reads.
function getUnfilledPatchWrite(section: Section, binding: Binding) {
  const contents = getClosureContents(binding);
  const reason = mapBodyParams(section, getWriteReason(binding));
  if (!contents && !reason) return;
  // Content taking the value as a closure needs it where the client keeps an instance.
  const guard = !isDynamicWriteGuard(section, reason)
    ? reason
      ? closureWriteConditions.get(binding)
      : getClientBranchGuard(section, contents)
    : orGuard(
        contents && getClientBranchGuard(section, contents),
        getUnfilledGuard(section, reason, undefined),
      );
  // None where the guard folds to never, decided before the write is built.
  if (!guard || !isNever(guard)) {
    let write: t.Expression = buildPatchWrite(
      section,
      binding,
      getPatchKey().MarkedWrite,
      getConstantSetup(section, binding),
    );
    // The walk re-runs subscribers where the write marked a change, so it ships after it;
    // a call may hand the client each subscriber's structure, unless no param selects one's.
    let walks = false;
    let structure: Sources[] | undefined = [];
    forEach(binding.closureSections, (closureSection) => {
      if (runsSubscribersByWrite(binding, closureSection)) {
        walks = true;
        const selected = getCallerSelectedStructure(binding, closureSection);
        structure = selected ? structure?.concat(selected) : undefined;
      }
    });
    if (walks) {
      const { sources } = binding;
      write = t.logicalExpression(
        "&&",
        write,
        andGuard(
          orCallerGroupGuards(
            section,
            undefined,
            "_client_guard",
            fromIter(structure || []),
          ),
          callRuntime(
            "_patch_subscribers",
            getScopeIdIdentifier(section),
            t.stringLiteral(getClosureSubscribersId(binding)),
            getReads(section, [binding], "_filled_guard", sources),
          ),
        ),
      );
    }
    return andGuard(guard, write);
  }
}

// The writes a client branch guard decides, at the section's end: its dynamic tags report
// the content they render as a client branch.
export function pushClientBranchGuardWrites(
  body: t.Statement[],
  section: Section,
) {
  if (!isKnownChild(section)) {
    forEach(section.bindings, pushClientBranchGuardWrite, body);
  }
}

function pushClientBranchGuardWrite(binding: Binding, body: t.Statement[]) {
  const write = hasClientBranchGuard(binding) && buildDeclarationWrite(binding);
  if (write) body.push(t.expressionStatement(write));
}

// A value dynamic tag content takes as a closure is written where a consumer
// renders that content as a client branch (`_client_branch_if`).
function hasClientBranchGuard(binding: Binding) {
  return !!getClosureContents(binding.canonical);
}

// The dynamic tag contents between a read and the value that take it as a content
// closure; a define renders where it is called.
export const getClosureContents = createOutputMemo(
  computeClosureContents,
  undefined,
);

function computeClosureContents(binding: Binding) {
  const seen = new Set<Section>();
  let contents: SortedOpt<Section>;
  const visit = (section: Section) => {
    for (let cur = section; cur !== binding.section; cur = cur.parent!) {
      if (seen.has(cur)) return;
      seen.add(cur);
      forEach(cur.renderedBy, visitCall);
      if (bindingUtil.has(getDynamicTagContentClosures(cur), binding)) {
        contents = sectionUtil.add(contents, cur);
      }
    }
  };
  const visitCall = (call: KnownTagExtra) =>
    visit(call.childScopeBinding.section);
  forEach(binding.closureSections, visit);
  return contents;
}

// A constant group's value seeds a created scope alone: a live one holds it.
function getConstantSetup(section: Section, binding: Binding) {
  const guard = getCallerGroupGuard(section, "_server_guard", binding.sources);
  return guard && ifEver(notGuard(guard));
}

// What an entry depends on (a `^` per owner up, as a bind's id), each where this instance's
// patch fills it (bare where the entry's guard, `check` on `entry`, tests it), joined as it renders.
function getReads(
  section: Section,
  roots: Binding[],
  check: GroupCheck,
  entry?: Sources,
) {
  // The one group the entry's guard checks, which a read of that group alone shares.
  const entryGroup =
    isGuardedReason(entry) &&
    !entry.global &&
    getSoleCallerGroup(section, entry);
  let joined = "";
  const guarded: [t.Expression, string][] = [];
  for (const { canonical: root } of roots) {
    // Only a marked write changes a read: one no patch writes names nothing.
    const hop = getPatchWrite(root) && getWriteHop(section, root);
    if (hop) {
      const sources = root.sources!;
      const guard =
        !sourcesUtil.has(entry, sources) &&
        !(
          entryGroup &&
          !sources.global &&
          isGuardedReason(sources) &&
          getSoleCallerGroup(section, sources) === entryGroup
        ) &&
        getCallerGroupGuard(section, check, sources);
      if (!guard || isAlways(guard)) joined += " " + hop;
      // A read no call's patch fills names nothing.
      else if (!isNever(guard)) guarded.push([guard, hop]);
    }
  }
  if (!guarded.length) {
    return joined ? t.stringLiteral(joined.slice(1)) : undefined;
  }
  if (!joined && guarded.length === 1) {
    return andGuard(guarded[0][0], t.stringLiteral(guarded[0][1]));
  }
  // Each guarded read leads with its space, which a sum of only those drops.
  let sum: t.Expression | undefined = joined
    ? t.stringLiteral(joined.slice(1))
    : undefined;
  for (const [guard, hop] of guarded) {
    const read = t.conditionalExpression(
      guard,
      t.stringLiteral(" " + hop),
      t.stringLiteral(""),
    );
    sum = sum ? t.binaryExpression("+", sum, read) : read;
  }
  return joined
    ? sum
    : t.callExpression(t.memberExpression(sum!, t.identifier("slice")), [
        t.numericLiteral(1),
      ]);
}

// The one caller group a guard over `list` checks at `section`, if just one.
function getSoleCallerGroup(section: Section, list: Opt<Sources>) {
  const seen = new Set<ParamReasonGroup>();
  getCallerGroups(section, list, seen);
  const [sole, other] = seen;
  return other ? undefined : sole;
}

// A filled reference a function's body reads where a patch may bind it: its write precedes the
// bind, which reads its mark.
function isFilledReference(binding: Binding) {
  const { canonical } = binding;
  return someDirectAlias(canonical, hasFilledReferenceRead, canonical);
}

// A read of the alias in the body of a function its template registers, with the binding among
// its filled references.
function hasFilledReferenceRead(alias: Binding, reference: Binding) {
  if (alias.reads) {
    for (const reads of alias.reads.values()) {
      if (some(reads, isFilledReferenceRead, reference)) return true;
    }
  }
  return false;
}

function isFilledReferenceRead({ fnRoot }: Read, reference: Binding) {
  return fnRoot && hasFilledReference(fnRoot, reference);
}

// A scope-bound function a holder compares by identity (`patches/marked-bind`): a marked slot, a
// fill or one binding a live one, here or in a call's template, or its template's caller.
export const comparesBoundFn = createOutputMemo(
  (fn: t.NodeExtra) =>
    // A function with filled references keeps its record wherever a patch binds it (its
    // registration and the filled references its body reads decide a new one), as the caller its
    // template returns it to may, down from any scope.
    getFilledReferences(fn)
      ? isTemplateReturn(fn.exprRoot || fn) || reachesBoundHolder(fn, bindsLive)
      : reachesBoundHolder(fn, comparesIdentity, readsAsValue),
  false,
);

function hasFilledReference(fn: t.FunctionExtra, reference: Binding) {
  return !!fn.reason && !!getFilledReferences(fn)?.includes(reference);
}

// A holder that compares a function by identity: a marked slot or a fill in its
// template, an effect or a fill in a call's.
function comparesIdentity(holder: Binding, own: boolean) {
  return (
    someDirectAlias(holder, hasValueRead) &&
    !isInvokeOnlyBinding(holder) &&
    (own
      ? getPatchWrite(holder) || !!getPatchFill(holder).fill
      : runsEffectOnPatch(holder) || !!getPatchFill(holder).fill)
  );
}

// A read taking the binding as a value, not only as a change handler its tag
// holds apart from what it changes (`changeHandler`).
function hasValueRead(binding: Binding) {
  return someReadOf(binding, isValueRead);
}

function readsAsValue(binding: Binding, expr: ReferencedExtra) {
  return some(binding.reads?.get(expr), isValueRead);
}

function isValueRead(read: Read) {
  return !read.extra.exprRoot.changeHandler;
}

// A holder of a function with filled references a patch binds: one this template writes, fills or
// returns, or another template's its entries or fill read.
function bindsLive(holder: Binding, own: boolean, expr?: t.NodeExtra) {
  return own
    ? getPatchWrite(holder) ||
        !!getPatchFill(holder).fill ||
        someBindingRead(holder, isTemplateReturn)
    : runsEffectOnPatch(holder) ||
        !!getPatchFill(holder).fill ||
        intersectsClientState(holder, expr!.callSiteExprs);
}

// A function reaches a holder `test` accepts (`own`: in its template, not a call's), or one
// that a dynamic tag's input reads, a template this one cannot see.
function reachesBoundHolder(
  fn: t.NodeExtra,
  test: (holder: Binding, own: boolean, expr?: t.NodeExtra) => boolean,
  carries?: (binding: Binding, expr: ReferencedExtra) => boolean,
) {
  const { program } = fn.section!;
  // Each holder walks once what its value reaches, by any part of each value: one choosing
  // it, another template's input, and on.
  const reaches = (holder: Binding) => {
    const seen = new Set<Binding>();
    const visit = (reached: Binding, expr?: t.NodeExtra): boolean => {
      if (seen.has(reached)) return false;
      seen.add(reached);
      return somePart(
        reached,
        (part) =>
          test(part, part.section.program === program, expr) ||
          someBindingRead(part, isStatelessDynamicTagInput) ||
          someDirectAlias(part, (alias) =>
            someDerivedRead(
              alias,
              (derived, expr) =>
                (!carries || carries(alias, expr)) && visit(derived, expr),
            ),
          ),
      );
    };
    return visit(holder, fn);
  };
  // Its holders are what its root expression derives, as main registers it
  // (`trackFunction`).
  return some((fn.exprRoot || fn).derives, reaches);
}

// A value that may be or hold a function its template registers with a scope,
// which a patch sends as a bind.
export function mayHoldScopeBoundFn(exprs: Opt<t.NodeExtra>) {
  return someFnValue(exprs, isScopeBoundRegisteredFn);
}

// A function the server never writes (no client code reads it, or only under a guard
// that folds to `0`) is never registered, so no patch binds it.
function isScopeBoundRegisteredFn(expr: t.NodeExtra) {
  return isRegisteredFnExtra(expr) && isScopeBoundFn(expr);
}

// The caller groups a closure's re-run by a write ships under: the written value's
// own, and those of the param-selected structure around the closure.
export function getClosureRenderGroups(closure: Binding, section: Section) {
  const { section: own } = closure;
  return {
    own: getCallerParamGroupsAt(closure.sources?.param, own),
    structure: (getCallerSelectedStructure(closure, section) || []).flatMap(
      (sources) => getCallerParamGroupsAt(sources.param, own),
    ),
  };
}

function toCanonical(binding: Binding) {
  return binding.canonical;
}
