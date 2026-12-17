import {
  getFile,
  getProgram,
  getTemplateId,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { toAccess } from "../../html/serializer";
import {
  type Binding,
  BindingType,
  getDebugNames,
  getDebugNamesAsIdentifier,
  getDebugAccess,
  hasNonConstantPropertyAlias,
  isDirectAlias,
  isRest,
  type ReferencedBindings,
} from "./bindings";
import { isOwnerResumedByMarker } from "./branch-tag";
import { getLastOwnSourceReturn } from "./finalize-references";
import { forEachIdentifier } from "./for-each-identifier";
import { canSkipUnselected, isForSelectorClosure } from "./for-selector";
import {
  generateUid,
  generateUidIdentifier,
  getUnusedParamIdentifier,
} from "./generate-uid";
import { getAccessorPrefix, getAccessorProp } from "./get-accessor-enums";
import { getDeclaredBindingExpression } from "./get-declared-binding-expression";
import { isOptimize, isOutputHTML } from "./marko-config";
import { buildRegistration } from "./module-registrations";
import {
  every,
  first,
  forEach,
  type Opt,
  push,
  reduce,
  some,
} from "./optional";
import { getReadReplacement } from "./read-replacement";
import {
  getNodeReasons,
  isGuardedReason,
  mapBodyParams,
  type Reason,
  type Reasons,
} from "./reasons";
import {
  type AssignedBindingExtra,
  getBindingsDerivedFrom,
  getReferencedBindings,
  getReferencedBindingsInFunction,
  hasResumableAssignment,
  hasResumableWriter,
  isAssignedBindingExtra,
  isPureExpr,
  isRegisteredFnExtra,
  isScopeBoundFn,
  type RegisteredFnExtra,
} from "./references";
import {
  insertStatementBefore,
  replaceWithStatements,
} from "./replace-with-statements";
import {
  callDebugRuntime,
  callRuntime,
  importRuntime,
  trimFalsyArgs,
} from "./runtime";
import {
  getClosureAccessorLiteral,
  getLocalsScopeAccessor,
  getPrefixedScopeAccessor,
  getScopeAccessor,
  getScopeAccessorLiteral,
  getScopeOffsetAccessorLiteral,
  getSectionScopesAccessorLiteral,
  getSlotAccessor,
} from "./scope-accessor";
import {
  createScopeReadExpression,
  getScopeExpression,
  localsIdentifier,
  scopeIdentifier,
} from "./scope-read";
import {
  forEachAncestorSection,
  getDynamicTagContentClosures,
  getDynamicClosureIndex,
  getForClosureIndex,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  isDirectClosure,
  isDynamicClosure,
  isInParentSection,
  isOptionalBranch,
  isSameOrAncestorSection,
  type Section,
  sectionUtil,
} from "./sections";
import { replaceMethodNode, simplifyFunction } from "./simplify-fn";
import { findSectionSlot, findSlot, type PlaceSlot, SlotKind } from "./slots";
import { sourcesUtil } from "./sources";
import {
  createOutputArray,
  createOutputMap,
  createOutputSectionArray,
  createOutputSectionRecord,
  createOutputSectionValue,
} from "./state";
import { toOnlyExpressionOrBlock } from "./to-only-or-block";
import { toMemberExpression, toObjectProperty } from "./to-property-name";
import {
  addImplicitPatternKeys,
  getRestPattern,
  withRestFallback,
} from "./translate-var";
import { traverseReplace } from "./traverse";
import { withLeadingComment } from "./with-comment";
import {
  andGuard,
  getExprIfWritten,
  getMarkerGuard,
  getWriteBit,
  getWriteGuardForAny,
  getWriteReason,
  isBranchAlwaysMarked,
  isWrittenWithoutAny,
} from "./write-guard";
import { flushInto } from "./writer";

export interface Signal {
  identifier: t.Identifier;
  referencedBindings: ReferencedBindings;
  section: Section;
  build: undefined | (() => t.Expression | undefined);
  register?: boolean;
  // Other emitted statements reference this signal's identifier directly (eg
  // the `_var` setup call), so even an empty signal keeps its declaration.
  referenced?: boolean;
  values: Array<{
    signal: Signal;
    /** None for a signal that runs on the scope alone. */
    value: t.Expression | undefined;
  }>;
  intersections: Opt<Signal>;
  /** Signals this one forwards into: they must declare first when the
   * forward simplifies to a bare, eagerly evaluated reference. */
  forwards: Opt<Signal>;
  render: t.Statement[];
  /** The `$signal` controller resets each run makes before its render. */
  abortResets: t.Statement[] | undefined;
  effect: t.Statement[];
  hasHTMLEffect: boolean;
  storesValue: boolean;
  forceStore: boolean;
  inline: { value: t.Expression | undefined } | undefined;
  export: boolean;
  extraArgs: t.Expression[] | undefined;
  extraArgsTranslated: boolean;
  prependStatements: t.Statement[] | undefined;
  buildAssignment:
    | ((valueSection: Section, value: t.Expression) => t.Expression | undefined)
    | undefined;
}

export const getSignals = createOutputSectionRecord<Map<unknown, Signal>>(
  () => new Map(),
);
// Registered content's closures its owners' scope flushes may lack, by section:
// one values object per owner down to the content's own.
export function getContentClosureValues(bodySection: Section) {
  const contentClosures = getDynamicTagContentClosures(bodySection);
  if (!contentClosures) return;
  const scope = generateUidIdentifier("scope");
  const closures = Array.isArray(contentClosures)
    ? contentClosures
    : [contentClosures];
  const ownerAccessor = getAccessorProp().Owner;
  const levels: t.Expression[] = [];
  for (let i = closures.length, section = bodySection.parent!; i;) {
    const props: t.ObjectProperty[] = [];
    while (i && closures[i - 1].section === section) {
      const closure = closures[--i];
      props.push(
        toObjectProperty(
          getScopeAccessor(closure),
          getDeclaredBindingExpression(closure),
        ),
      );
    }
    // Resume walks up through each owner while the payload evaluates, before
    // any scope flush could link it, so every level below another links its owner.
    if (i) {
      props.push(
        toObjectProperty(
          ownerAccessor,
          t.callExpression(scope, [getScopeIdIdentifier(section.parent!)]),
        ),
      );
    }
    levels.push(t.objectExpression(props));
    section = section.parent!;
  }
  return { scope, levels: levels.reverse() };
}

const getScopeProperties = createOutputSectionRecord<
  Map<string, { expression: t.Expression; reason: Reason }>
>(() => new Map());
export function writeSlot(
  slot: PlaceSlot | undefined,
  expression: t.Expression,
) {
  const reason = slot?.reason;
  if (reason) {
    const accessor = getSlotAccessor(slot!);
    getScopeProperties(slot!.section).set(accessor, {
      expression,
      reason,
    });
    return accessor;
  }
}

const getSectionDebugVars = createOutputSectionRecord<
  Map<string, [name: string, loc?: string]>
>(() => new Map());
// Names a runtime-serialized internal slot (eg a controllable's handler) in
// debug "Unable to serialize" errors; these never pass through `writeScope`.
export function setSectionDebugVar(
  section: Section,
  accessor: string,
  name: string,
  loc: t.SourceLocation | null | undefined,
) {
  if (!isOptimize()) {
    getSectionDebugVars(section).set(
      accessor,
      loc ? [name, getDebugLoc(loc)] : [name],
    );
  }
}

// Each wraps the section's scope write in the order added.
const writeScopeBuilders =
  createOutputSectionArray<(writeCall: t.Expression) => t.Expression>();
export function addWriteScopeBuilder(
  section: Section,
  builder: (writeCall: t.Expression) => t.Expression,
) {
  writeScopeBuilders.push(section, builder);
}

function buildScopeWrite(
  writeCall: t.Expression,
  build: (writeCall: t.Expression) => t.Expression,
) {
  return build(writeCall);
}

const htmlDynamicClosureInstancesIdentifier = createOutputMap<
  Signal,
  t.Identifier
>();

export const htmlSectionStatements = createOutputSectionArray<t.Statement>();

// What a section's html renderer returns: its `<return>` value.
export const getReturnValueIdentifier = createOutputSectionRecord(() =>
  generateUidIdentifier("return"),
);

const getBindingGetterIdMap = createOutputSectionRecord<
  Map<Binding, t.Identifier>
>(() => new Map());

export function getBindingGetterIdentifier(binding: Binding, section: Section) {
  const idsMap = getBindingGetterIdMap(section);
  let identifier = idsMap.get(binding);
  if (!identifier) {
    idsMap.set(
      binding,
      (identifier = generateUidIdentifier(
        `${section.name ? `${section.name}__` : ""}${binding.originalName ?? binding.name}_getter`,
      )),
    );
  }
  return identifier;
}

export function getSignal(
  section: Section,
  referencedBindings: ReferencedBindings,
  name?: string,
) {
  if (referencedBindings && !Array.isArray(referencedBindings)) {
    if (referencedBindings.type === BindingType.constant) {
      return getSignal(section, undefined);
    }

    if (referencedBindings.section !== section) {
      const canonicalReference = referencedBindings.canonical;
      if (canonicalReference !== referencedBindings) {
        return getSignal(section, canonicalReference);
      }
    }
  }

  const signals = getSignals(section);
  let signal = signals.get(referencedBindings)!;
  if (!signal) {
    const signalName =
      name ??
      (referencedBindings
        ? getDebugNamesAsIdentifier(referencedBindings)
        : "setup");
    const exportName = referencedBindings
      ? !Array.isArray(referencedBindings) &&
        referencedBindings.section === section &&
        getProgram().node.extra.exportNames!.params.get(referencedBindings)
      : !section.parent && getProgram().node.extra.exportNames!.setup;

    signals.set(
      referencedBindings,
      (signal = {
        identifier: exportName
          ? t.identifier(exportName)
          : generateUidIdentifier(
              section.name ? `${section.name}__${signalName}` : signalName,
            ),
        referencedBindings,
        section,
        values: [],
        intersections: undefined,
        forwards: undefined,
        render: [],
        abortResets: undefined,
        effect: [],
        hasHTMLEffect: false,
        build: undefined,
        export: !!exportName,
        storesValue: !!(
          referencedBindings &&
          (Array.isArray(referencedBindings) ||
            referencedBindings.type === BindingType.dom ||
            referencedBindings.type === BindingType.let ||
            referencedBindings.section !== section ||
            referencedBindings.closureSections ||
            referencedBindings.hoists ||
            referencedBindings.localOf ||
            getWriteReason(referencedBindings))
        ),
        forceStore: false,
        inline: undefined,
        extraArgs: undefined,
        extraArgsTranslated: false,
        prependStatements: undefined,
        buildAssignment: undefined,
      }),
    );

    if (isOutputHTML()) {
      return signal;
    } else if (!referencedBindings) {
      signal.build = () => buildSignalFn(signal);
    } else if (Array.isArray(referencedBindings)) {
      const meta = section.intersections!.get(referencedBindings)!;
      forEach(meta.source || referencedBindings, subscribeToBinding, signal);
      if (meta.source) {
        const sourceSignal = getSignal(section, meta.source);
        forEach(referencedBindings, (member) => {
          const memberSignal = getSignal(section, member);
          // A member only its intersection reads is computed there from the source,
          // unless client code reads it after resume: then it reads what the server wrote.
          const inline =
            !member.propertyAliases &&
            member.reads?.size === 1 &&
            !getWriteReason(member) &&
            sourceSignal.values.find((v) => v.signal === memberSignal);
          if (inline) {
            memberSignal.inline = inline;
          } else {
            memberSignal.storesValue = memberSignal.forceStore = true;
          }
        });
      }
      signal.build = () => {
        const fn = buildSignalFn(signal);
        // A source intersection runs in its source's pass, so it needs no `_or`.
        if (meta.source) return fn;
        const { returnedBy } = meta;
        const defaultPending =
          returnedBy || referencedBindings.length > 2
            ? t.numericLiteral(referencedBindings.length - 1)
            : undefined;
        const scopeIdAccessor =
          returnedBy && getScopeOffsetAccessorLiteral(returnedBy, true);
        return callRuntime(
          "_or",
          t.numericLiteral(meta.id),
          fn,
          defaultPending,
          scopeIdAccessor,
        );
      };
    } else if (
      referencedBindings.section !== section &&
      sectionUtil.has(referencedBindings.closureSections, section)
    ) {
      signal.build = () => {
        const closure = referencedBindings;
        const render = buildSignalFn(signal);
        // A branch in a section the output never renders is never translated,
        // so it has no hop out of it.
        if (!section.structure || !isDirectClosure(section, closure)) {
          const getOwnerScope = isInParentSection(closure, section)
            ? undefined
            : t.arrowFunctionExpression(
                [scopeIdentifier],
                getScopeExpression(section, closure.section),
              );
          // Keyed on this subscriber section, as the HTML registration is: a
          // sibling closure section's id is one nothing looks up.
          const resumeId = getClosureSubscribeId(section, closure);
          return callRuntime(
            "_closure_get",
            getClosureAccessorLiteral(closure),
            render,
            getOwnerScope,
            resumeId,
          );
        }

        // The hop from a branch of an `<if>` or `<for>` to the scope its closure
        // is in, or to the loop's selector reading it there.
        const branch = section.branch!;
        const owner = section.parent!;
        const accessor = getScopeAccessorLiteral(branch.tag.nodeBinding, true);
        if (branch.kind === "if") {
          return callRuntime(
            "_if_closure",
            accessor,
            t.numericLiteral(branch.index),
            render,
          );
        }

        if (isForSelectorClosure(section, closure)) {
          const getValueScope =
            closure.section !== owner &&
            t.arrowFunctionExpression(
              [scopeIdentifier],
              getScopeExpression(owner, closure.section),
            );
          return callRuntime(
            canSkipUnselected(closure, owner, signal.render)
              ? "_for_selected"
              : "_for_selector",
            accessor,
            getScopeAccessorLiteral(closure, true),
            render,
            getValueScope,
          );
        }

        // A loop settles its rows in its value's render, which waits for the scope
        // offset of the last child whose returned value that value reads.
        const returnedBy = getLastOwnSourceReturn(
          getReferencedBindings(branch.tag),
          owner,
        );
        const id = t.numericLiteral(
          closure.closureId! + getForClosureIndex(closure, section),
        );
        const scopeIdAccessor =
          returnedBy && getScopeOffsetAccessorLiteral(returnedBy, true);
        return callRuntime(
          "_for_closure",
          accessor,
          render,
          id,
          scopeIdAccessor,
        );
      };
    }
  }
  return signal;
}

// The id a subscriber that resumes after its owner subscribes by, for a dynamic
// closure the client can change (state no resumed instance writes never does).
function getClosureSubscribeId(section: Section, closure: Binding) {
  const { sources } = closure;
  if (
    sources &&
    isDynamicClosure(section, closure) &&
    (!sources.state || some(sources.state, hasResumableWriter))
  ) {
    return t.stringLiteral(getResumeRegistryId(section, closure, "subscribe"));
  }
}

export function initValue(binding: Binding, isLet = false) {
  const section = binding.section;
  const signal = getSignal(section, binding);
  // Lazy reads read the value from its scope slot.
  if (binding.hasLazyReads) signal.storesValue = signal.forceStore = true;
  signal.build = () => {
    if (isPureMemberForwarder(binding)) {
      return undefined;
    }

    const fn = buildSignalFn(signal);
    if (!buildsStore(binding, signal)) {
      return fn;
    }

    return callRuntime(
      isLet ? (signal.extraArgs ? "_let_change" : "_let") : "_const",
      getScopeAccessorLiteral(binding, true, isLet),
      fn,
    );
  };

  binding.aliases?.forEach(initAliasValue);
  binding.propertyAliases?.forEach(initAliasValue);
  return signal;
}

// The signal is the `_const`/`_let` store keeping the value in its slot.
function buildsStore(binding: Binding, signal: Signal) {
  return (
    signal.forceStore ||
    (!isDirectAlias(binding) &&
      (signal.storesValue || aliasStoresValue(binding)) &&
      signalHasWork(signal))
  );
}

function initAliasValue(alias: Binding) {
  if (alias.type !== BindingType.constant) initValue(alias);
}

// A direct alias's work reads the slot of the binding it aliases, one hop up.
function aliasStoresValue(binding: Binding) {
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      if (isDirectAlias(alias) && getSignal(alias.section, alias).storesValue) {
        return true;
      }
    }
  }
  return false;
}

export function signalHasWork(signal: Signal): boolean {
  if (
    signal.extraArgs ||
    signal.forceStore ||
    signal.render.length ||
    signal.effect.length ||
    signal.values.length ||
    signal.intersections
  ) {
    return true;
  }
  const binding = signal.referencedBindings;
  if (binding) {
    if (
      !Array.isArray(binding) &&
      (binding.closureSections ||
        binding.type === BindingType.dom ||
        (binding.section === signal.section &&
          (binding.hoists ||
            binding.aliases ||
            hasNonConstantPropertyAlias(binding))))
    ) {
      return true;
    }
  } else if (signal.section.referencedClosures) {
    return true;
  }
  return false;
}

function isPureMemberForwarder(binding: Binding): boolean {
  if (
    binding.property === undefined ||
    binding.reads ||
    binding.exposed ||
    binding.aliases ||
    binding.assignments ||
    // Which a closure (a `<for>` selector's too) or a server write also sets.
    getSignal(binding.section, binding).storesValue
  ) {
    return false;
  }

  return hasNonConstantPropertyAlias(binding);
}

// Each param the body reads, named in its position.
function getParamArgs(
  params: NonNullable<Binding["propertyAliases"]>,
  supplied: number,
) {
  let length = supplied;
  while (length && !getReadParam(params, length - 1)) length--;
  const args: t.Identifier[] = [];
  for (let i = 0; i < length; i++) {
    const alias = getReadParam(params, i);
    args.push(alias ? t.identifier(alias.name) : getUnusedParamIdentifier());
  }
  return args;
}

function getReadParam(
  params: NonNullable<Binding["propertyAliases"]>,
  index: number,
) {
  const alias = params.get(index + "");
  return alias?.type !== BindingType.constant && alias;
}

// Forwards each member of `value`, the value of `binding`, to its property alias,
// or past one that only forwards its own members.
function pushMemberForwards(
  signal: Signal,
  value: t.Expression,
  binding: Binding,
) {
  for (const [key, alias] of binding.propertyAliases!) {
    if (alias.type !== BindingType.constant) {
      pushMemberForward(
        signal,
        alias,
        toMemberExpression(t.cloneNode(value, true), key, binding.nullable),
      );
    }
  }
}

function pushMemberForward(
  signal: Signal,
  alias: Binding,
  member: t.Expression,
) {
  if (isPureMemberForwarder(alias)) {
    pushMemberForwards(signal, member, alias);
  } else {
    pushForward(signal, getSignal(alias.section, alias), member);
  }
}

function pushForward(signal: Signal, target: Signal, value: t.Expression) {
  if (pushSignalCall(signal, target, value)) {
    signal.forwards = push(signal.forwards, target);
  }
}

// Calls `target` with `value`, or runs its statements in place when it is
// inlined; true for a call.
function pushSignalCall(
  signal: Signal,
  target: Signal,
  value: t.Expression | undefined,
) {
  if (isInlinedValue(target)) {
    // Its one read, now in the caller, reads the value as the caller reads it.
    target.inline = { value };
    traverseReplace(target.inline, "value", replaceRenderNode, signal);
    buildSignalFn(target);
    signal.render.push(...target.render);
    return false;
  }

  signal.render.push(
    t.expressionStatement(
      t.callExpression(
        target.identifier,
        trimFalsyArgs([
          scopeIdentifier,
          value,
          ...getTranslatedExtraArgs(target),
        ]),
      ),
    ),
  );
  return true;
}

// A derived value or property alias read once has one caller, the signal
// computing it, so its read runs there with its value in place.
function isInlinedValue(signal: Signal) {
  const binding = signal.referencedBindings;
  if (
    !binding ||
    Array.isArray(binding) ||
    binding.reads?.size !== 1 ||
    signal.storesValue ||
    signal.referenced ||
    binding.exposed ||
    binding.assignments ||
    binding.aliases ||
    binding.propertyAliases ||
    (binding.property === undefined &&
      (binding.type !== BindingType.derived ||
        binding.aliasOf ||
        // Moved into its read, it must not depend on running first.
        !every(binding.derivedFrom || undefined, isPureExpr)))
  ) {
    return false;
  }

  // A read in a function names the value lexically, so it needs the param.
  const [read] = binding.reads.values();
  if (Array.isArray(read) || read!.fnRoot) return false;

  // A local closure's signal is built after its reads resolve, too late to
  // take in what it computes.
  const from = getBindingsDerivedFrom(binding);
  return Array.isArray(from) || !from?.localOf;
}

export function buildSignalFn(signal: Signal): t.Expression {
  if (signal.abortResets) {
    signal.render = signal.abortResets.concat(signal.render);
  }

  const section = signal.section;
  const binding = signal.referencedBindings;
  const isIntersection = Array.isArray(binding);
  const isBinding = binding && !isIntersection;
  const isValue = isBinding && binding.section === section;
  const paramArgs =
    isValue &&
    binding.propertyAliases &&
    binding === section.params &&
    section.suppliedParams &&
    getParamArgs(binding.propertyAliases, section.suppliedParams);

  if (isValue) {
    if (binding.aliases) {
      for (const alias of binding.aliases) {
        const aliasSignal = getSignal(alias.section, alias);
        if (signalHasWork(aliasSignal)) {
          let value: t.Expression = createScopeReadExpression(binding);
          if (isRest(alias)) {
            const aliasId = t.identifier(alias.name);
            value = t.callExpression(
              t.arrowFunctionExpression(
                [getRestPattern(alias, aliasId, binding, true)],
                aliasId,
              ),
              [withRestFallback(alias, binding, value)],
            );
          }
          pushForward(signal, aliasSignal, value);
        }
      }
    }

    if (paramArgs) {
      for (const [key, alias] of binding.propertyAliases!) {
        if (alias.type !== BindingType.constant) {
          pushMemberForward(signal, alias, t.cloneNode(paramArgs[+key]));
        }
      }
    } else if (binding.propertyAliases) {
      pushMemberForwards(signal, createScopeReadExpression(binding), binding);
    }

    const assertHoist =
      binding.hoists &&
      callDebugRuntime(
        "_debug_assert_hoist",
        createScopeReadExpression(binding),
      );
    if (assertHoist) signal.render.push(t.expressionStatement(assertHoist));
  }

  for (const value of signal.values) {
    if (value.signal.inline) {
      continue;
    }
    if (signalHasWork(value.signal)) {
      pushSignalCall(signal, value.signal, value.value);
    } else {
      signal.render.push(
        t.expressionStatement(
          withLeadingComment(
            value.value!,
            getDebugNames(value.signal.referencedBindings),
          ),
        ),
      );
    }
  }

  forEach(signal.intersections, pushIntersectionCall, signal);

  if (isBinding && binding.sources) {
    let dynamicClosureArgs: t.Expression[] | undefined;
    let dynamicClosureSignalIdentifier: t.Identifier | undefined;
    forEach(binding.closureSections, (closureSection) => {
      if (!isDynamicClosure(closureSection, binding)) {
        // An optional branch's direct closure comes from its parent's signal.
        if (closureSection.parent === section) {
          pushScopeCall(
            signal.render,
            getSignal(closureSection, binding).identifier,
          );
        }
      } else if (isValue) {
        if (!dynamicClosureArgs) {
          dynamicClosureArgs = [];
          dynamicClosureSignalIdentifier = generateUidIdentifier(
            signal.identifier.name + "__closure",
          );
          pushScopeCall(signal.render, dynamicClosureSignalIdentifier);
        }

        dynamicClosureArgs.push(getSignal(closureSection, binding).identifier);
      }
    });

    if (dynamicClosureSignalIdentifier) {
      (signal.prependStatements ||= []).push(
        t.variableDeclaration("const", [
          t.variableDeclarator(
            dynamicClosureSignalIdentifier,
            callRuntime("_closure", ...dynamicClosureArgs!),
          ),
        ]),
      );
    }
  }

  if (signal.effect.length) {
    pushScopeCall(signal.render, getSignalEffectIdentifier(signal));
  }

  if (paramArgs) {
    // A body given one value forwards it to its signal; one given more may stand in
    // only by a param's `_const` store, which takes one value.
    const first = binding.propertyAliases!.get("0");
    const target = signal.forwards;
    if (
      first &&
      target === getSignal(first.section, first) &&
      getOnlyCall(signal.render) &&
      (section.suppliedParams === 1 || buildsStore(first, target))
    ) {
      return target.identifier;
    }
    return t.arrowFunctionExpression(
      [scopeIdentifier, ...paramArgs],
      toOnlyExpressionOrBlock(signal.render),
    );
  }

  if (isValue && !signal.storesValue) {
    const call = getOnlyCall(signal.render);
    if (
      call &&
      call.callee.type === "Identifier" &&
      call.arguments.length === 2 &&
      call.arguments[0] === scopeIdentifier &&
      isOwnValueRead(call.arguments[1], binding)
    ) {
      // The signal only forwards its scope and value to another signal:
      // `(scope, value) => fn(scope, value)` is equivalent to `fn`.
      return call.callee;
    }

    return t.arrowFunctionExpression(
      [scopeIdentifier, t.identifier(binding.canonical.name)],
      toOnlyExpressionOrBlock(signal.render),
    );
  }

  return toScopeFn(signal.render);
}

function pushIntersectionCall(intersection: Signal, signal: Signal) {
  pushScopeCall(signal.render, intersection.identifier);
}

// `(scope) => fn(scope)` is `fn`.
function toScopeFn(render: t.Statement[]): t.Expression {
  const call = getOnlyCall(render);
  if (
    call &&
    call.arguments.length === 1 &&
    call.arguments[0] === scopeIdentifier
  ) {
    if (
      call.callee.type === "MemberExpression" &&
      call.callee.property.type === "Identifier" &&
      call.callee.property.name === getAccessorProp().Owner
    ) {
      // Special case closure reads of `IDENTIFIER._`.
      return call.callee.object;
    }

    return call.callee as t.Expression;
  }

  return t.arrowFunctionExpression(
    [scopeIdentifier],
    toOnlyExpressionOrBlock(render),
  );
}

// The call a render of a single call statement makes.
function getOnlyCall(render: t.Statement[]) {
  if (render.length === 1) {
    const [first] = render;
    if (
      first.type === "ExpressionStatement" &&
      first.expression.type === "CallExpression"
    ) {
      return first.expression;
    }
  }
}

function pushScopeCall(render: t.Statement[], callee: t.Expression) {
  render.push(
    t.expressionStatement(t.callExpression(callee, [scopeIdentifier])),
  );
}

function getSignalEffectIdentifier(signal: Signal) {
  return t.identifier(`${signal.identifier.name}__script`);
}

const emptyExtraArgs: never[] = [];
function getTranslatedExtraArgs(signal: Signal) {
  if (signal.extraArgs) {
    if (!signal.extraArgsTranslated) {
      signal.extraArgsTranslated = true;
      traverseReplace(signal, "extraArgs", replaceRenderNode);
    }

    return signal.extraArgs;
  }

  return emptyExtraArgs;
}

function isOwnValueRead(node: t.Node, binding: Binding) {
  const { extra } = node;
  const read = extra?.read;
  return (
    !!read &&
    !extra!.assignment &&
    read.binding === binding &&
    read.properties === undefined
  );
}

function subscribeToBinding(binding: Binding, intersection: Signal) {
  if (binding.type !== BindingType.constant) {
    const source = binding.canonical;
    const providerSignal = getSignal(intersection.section, source);
    providerSignal.storesValue = true;
    providerSignal.intersections = push(
      providerSignal.intersections,
      intersection,
    );
  }
}

export function trimEmptyArgs(
  args: (t.Expression | undefined | false)[],
): t.Expression[] {
  let finalLen = 0;

  for (let i = args.length; i--;) {
    const arg = args[i];
    if (
      !arg ||
      t.isNullLiteral(arg) ||
      (t.isUnaryExpression(arg) && arg.operator === "void") ||
      (t.isArrowFunctionExpression(arg) &&
        t.isBlockStatement(arg.body) &&
        !arg.body.body.length)
    ) {
      args[i] = t.numericLiteral(0);
    } else {
      if (
        t.isArrowFunctionExpression(arg) &&
        t.isBlockStatement(arg.body) &&
        arg.body.body.length === 1 &&
        t.isExpressionStatement(arg.body.body[0])
      ) {
        arg.body = arg.body.body[0].expression;
      }
      finalLen ||= i + 1;
    }
  }

  args.length = finalLen;
  return args as t.Expression[];
}
// Work for `expr` runs when what it references changes, in setup if nothing
// (or no `expr`); a `statement` given as an expression is wrapped as one.
export function addStatement(
  type: "render" | "effect",
  targetSection: Section,
  expr: t.NodeExtra | undefined,
  statement: t.Statement | t.Statement[] | t.Expression,
  isPure?: boolean,
): void {
  const signal = getSignal(targetSection, getReferencedBindings(expr));
  const statements = signal[type];

  if (Array.isArray(statement)) {
    statements.push(...statement);
  } else {
    statements.push(
      t.isExpression(statement) ? t.expressionStatement(statement) : statement,
    );
  }

  signal.storesValue ||= !isPure || type === "effect";
}

// Runs a `<log>` or `<debug>` statement where the tag is: in place on the
// server, and on the client whenever its value changes.
export function addTagStatement(
  tag: t.NodePath<t.MarkoTag>,
  statement: t.Statement,
) {
  if (isOutputHTML()) {
    // Buffered markup is deliberately not flushed first: source-order
    // interleaving of a dev statement is not worth splitting the html write.
    insertStatementBefore(tag, statement);
  } else {
    addStatement(
      "render",
      getSection(tag),
      tag.node.attributes[0]?.value.extra,
      statement,
    );
    replaceWithStatements(tag);
  }
}

// A `$signal` read's controller is reset whenever its expression's signal runs.
export function addAbortReset(
  targetSection: Section,
  expr: t.NodeExtra,
  abortId: number,
) {
  const signal = getSignal(targetSection, getReferencedBindings(expr));
  (signal.abortResets ||= []).push(
    t.expressionStatement(
      t.callExpression(importRuntime("$signalReset"), [
        scopeIdentifier,
        t.numericLiteral(abortId),
      ]),
    ),
  );
  signal.storesValue = true;
}

export function addValue(
  targetSection: Section,
  expr: t.NodeExtra | undefined,
  signal: Signal,
  value?: t.Expression,
) {
  const parentSignal = getSignal(targetSection, getReferencedBindings(expr));
  parentSignal.values.push({
    signal,
    value,
  });

  parentSignal.storesValue ||= !!(
    t.isFunction(value) &&
    value.extra &&
    getReferencedBindingsInFunction(value.extra)
  );
}

export function getResumeRegistryId(
  section: Section,
  referencedBindings: string | ReferencedBindings,
  type?: string,
) {
  const {
    markoOpts,
    opts: { filename },
  } = getFile();
  // Every segment is self-delimiting (`#id` per binding, `*` for string kinds),
  // and a binding another section owns names that section, since ids restart.
  let name = "";
  if (referencedBindings) {
    if (typeof referencedBindings === "string") {
      name += `*${referencedBindings}`;
    } else {
      name = reduce(referencedBindings, appendBindingKey, name, section);
    }
  }
  return getTemplateId(
    markoOpts,
    filename as string,
    `${section.id}${name}${type ? "/" + type : ""}`,
  );
}

// Writes the section's signals, returning its setup's identifier once written.
export function writeSignals(section: Section) {
  const seen = new Set<Signal>();
  let setup: t.Identifier | undefined;
  forEach(section.bindings, writeBindingGetters);

  for (const signal of getSignals(section).values()) {
    writeSignal(signal);
  }

  function writeSignal(signal: Signal) {
    if (seen.has(signal)) return;
    seen.add(signal);

    for (const value of signal.values) {
      writeSignal(value.signal);
      traverseReplace(value, "value", replaceRenderNode);
    }

    forEach(signal.intersections, writeSignal);

    // Its caller writes its reads in place.
    if (isInlinedValue(signal)) return;

    let effectDeclarator: t.VariableDeclarator | undefined;
    if (signal.effect.length) {
      traverseReplace(signal, "effect", replaceEffectNode);
      const effectIdentifier = getSignalEffectIdentifier(signal);
      const effectFn = t.arrowFunctionExpression(
        [scopeIdentifier],
        toOnlyExpressionOrBlock(signal.effect),
      );
      effectDeclarator = t.variableDeclarator(
        effectIdentifier,
        callRuntime(
          "_script",
          t.stringLiteral(
            getResumeRegistryId(section, signal.referencedBindings),
          ),
          effectFn,
        ),
      );
    }

    let signalDeclaration: t.Statement | undefined;
    if (signal.build) {
      let value = signal.build();
      // A built bare identifier, or one a `_const`/`_let` store takes as its
      // fn, references its forward target when the module evaluates.
      const buildsEagerForward =
        t.isIdentifier(value) ||
        (t.isCallExpression(value) && t.isIdentifier(value.arguments.at(-1)));

      if (
        !value ||
        (!signal.referenced &&
          t.isFunction(value) &&
          t.isBlockStatement(value.body) &&
          !value.body.body.length)
      ) {
        return;
      }

      if (t.isCallExpression(value)) {
        trimEmptyArgs(value.arguments as t.Expression[]);
      }

      if (signal.register) {
        value = callRuntime(
          "_var_resume",
          t.stringLiteral(
            getResumeRegistryId(section, signal.referencedBindings, "var"),
          ),
          value,
        );
      }

      if (buildsEagerForward) forEach(signal.forwards, writeSignal);
      const signalDeclarator = t.variableDeclarator(signal.identifier, value);
      signalDeclaration =
        !section.parent &&
        !signal.referencedBindings &&
        (t.isFunctionExpression(value) || t.isArrowFunctionExpression(value))
          ? t.functionDeclaration(
              signal.identifier,
              value.params,
              t.isExpression(value.body)
                ? t.blockStatement([t.expressionStatement(value.body)])
                : value.body,
            )
          : t.variableDeclaration("const", [signalDeclarator]);
      if (signal.export) {
        signalDeclaration = t.exportNamedDeclaration(signalDeclaration);
      }
    }

    traverseReplace(signal, "render", replaceRenderNode, signal);

    const signalStatements = signal.prependStatements || [];

    if (effectDeclarator) {
      signalStatements.push(t.variableDeclaration("const", [effectDeclarator]));
    }

    if (signalDeclaration) {
      signalStatements.push(signalDeclaration);
    }
    getProgram().node.body.push(...signalStatements);

    if (!signal.referencedBindings) setup = signal.identifier;
  }

  return setup;
}

function writeBindingGetters(binding: Binding) {
  if (!binding.getters) return;
  for (const [section, hasReference] of binding.getters) {
    const getterIdentifier = getBindingGetterIdentifier(binding, section);
    const accessors: t.Expression[] = [getScopeAccessorLiteral(binding, true)];
    forEachAncestorSection(
      binding.section,
      section,
      pushInstancesAccessor,
      accessors,
    );

    getProgram().node.body.push(
      t.variableDeclaration("const", [
        t.variableDeclarator(
          getterIdentifier,
          sectionUtil.has(binding.hoists, section)
            ? hasReference
              ? callRuntime(
                  "_hoist_resume",
                  t.stringLiteral(
                    getResumeRegistryId(section, binding, "hoist"),
                  ),
                  ...accessors,
                )
              : callRuntime("_hoist", ...accessors)
            : hasReference
              ? callRuntime(
                  "_el_resume",
                  t.stringLiteral(
                    getResumeRegistryId(binding.section, binding),
                  ),
                  ...accessors,
                )
              : callRuntime("_el", ...accessors),
        ),
      ]),
    );
  }
}

function pushInstancesAccessor(section: Section, accessors: t.Expression[]) {
  const instancesAccessor = getSectionScopesAccessorLiteral(section);
  const { branch } = section;
  // The branches of an `<if>` chain share one slot, so the read checks which renders.
  accessors.push(
    branch?.kind === "if" && Array.isArray(branch.tag.nodeBinding.branchBodies)
      ? t.arrayExpression([
          instancesAccessor,
          t.stringLiteral(
            getPrefixedScopeAccessor(
              branch.tag.nodeBinding,
              getAccessorPrefix().ConditionalRenderer,
            ),
          ),
          t.numericLiteral(branch.index),
        ])
      : instancesAccessor,
  );
}

export function writeRegisteredFns() {
  const statements: t.Statement[] = [];
  for (const { node, extra } of registeredFns) {
    const { name, referencesScope } = extra;
    let fn: t.Statement;
    if (isScopeBoundFn(extra)) {
      let params: (t.Identifier | t.Pattern)[];
      let prologue: t.Statement[] | undefined;
      if (extra.referencedLocalBindingsInFunction) {
        // The scope hop stays inside the returned function: resume may call
        // the factory before its scopes resume (stubs fill in place).
        params = [localsIdentifier];
        if (referencesScope) {
          prologue = [
            t.variableDeclaration("const", [
              t.variableDeclarator(
                scopeIdentifier,
                t.memberExpression(
                  localsIdentifier,
                  t.identifier(getAccessorProp().Owner),
                ),
              ),
            ]),
          ];
        }
      } else {
        params = [scopeIdentifier];
      }
      // A const arrow (unlike a function declaration) lets the minifier fold
      // the factory into its lone `_resume` call site.
      const body = toReturnedFunction(node, prologue);
      fn = t.variableDeclaration("const", [
        t.variableDeclarator(
          t.identifier(name),
          t.arrowFunctionExpression(
            params,
            body.length === 1 && body[0].type === "ReturnStatement"
              ? body[0].argument!
              : t.blockStatement(body),
          ),
        ),
      ]);
    } else if (node.type === "FunctionDeclaration" && node.id?.name === name) {
      fn = node;
    } else {
      fn = t.functionDeclaration(
        t.identifier(name),
        node.params as t.FunctionDeclaration["params"],
        node.body.type === "BlockStatement"
          ? node.body
          : t.blockStatement([t.returnStatement(node.body)]),
        node.generator,
        node.async,
      );
    }

    statements.push(fn);
  }

  for (const { extra } of registeredFns) {
    statements.push(buildRegistration(extra.name, extra.registryId));
  }

  getProgram().node.body.push(...statements);
}

function toReturnedFunction(rawFn: t.Function, prologue?: t.Statement[]) {
  const fn = simplifyFunction(rawFn);
  if (prologue) {
    if (fn.body.type !== "BlockStatement") {
      fn.body = t.blockStatement([t.returnStatement(fn.body)]);
    }
    fn.body.body.unshift(...prologue);
  }
  return fn.type === "FunctionDeclaration"
    ? [fn, t.returnStatement(fn.id!)]
    : [t.returnStatement(fn)];
}

export function addHTMLEffectCall(section: Section, expr?: t.NodeExtra) {
  const signal = getSignal(section, getReferencedBindings(expr));
  signal.hasHTMLEffect = true;
}

export function writeHTMLResumeStatements(
  path: t.NodePath<t.MarkoTag> | t.NodePath<t.Program>,
) {
  const bodyPath = flushInto(path);
  const section = getSectionForBody(bodyPath);
  if (!section) return;

  // The scope written below names each assigned param's change handler; only
  // a tag body's section has params.
  if (section.params) {
    for (const param of (bodyPath as t.NodePath<t.MarkoTagBody>).get(
      "params",
    )) {
      addImplicitPatternKeys(param);
    }
  }

  const body = bodyPath.node.body as t.Statement[];
  const allSignals = Array.from(getSignals(section).values());
  const scopeIdIdentifier = getScopeIdIdentifier(section);
  const nodeReasons = getNodeReasons(section);
  const markerAlwaysWritten = some(nodeReasons, isAlwaysWritten, section);
  // Built at its first read, since a group check's second use shares it.
  let markerGuard: t.Expression | undefined;
  // Whether any node of the section writes a marker, as the same argument
  // shape `_if` and `_await` take: absent when always, `0` when never.
  const getSectionMarkerGuard = () =>
    markerAlwaysWritten
      ? undefined
      : (markerGuard ||= getWriteGuardForAny(section, nodeReasons, true));
  const sectionReason = section.reason;
  // The scope write's reason as the section guards it: what it writes with the scope takes no
  // guard its guard implies.
  const ownSectionReason = mapBodyParams(section, sectionReason);
  // The client reads the scope's closest branch wherever the server writes
  // state its handlers assign or a subscription for it: with the scope, or with
  // subscriber sets written only for some renders.
  let linkedWithScope = some(section.bindings, isClientAssignedLet);
  let linkReasons: Reasons | undefined;
  forEach(section.referencedClosures, (closure) => {
    if (closure.sources) {
      const branch = closureBranches.ensure(closure, getClosureBranch);
      if (isDynamicClosure(section, closure)) {
        const closureScopes = findSlot(closure, SlotKind.ClosureScopes);
        const closureSignal = getSignal(closure.section, closure);
        let identifier =
          htmlDynamicClosureInstancesIdentifier.get(closureSignal);
        if (!identifier) {
          htmlDynamicClosureInstancesIdentifier.set(
            closureSignal,
            (identifier = generateUidIdentifier(
              closureSignal.identifier.name + "__closures",
            )),
          );

          const set = t.newExpression(t.identifier("Set"), []);

          htmlSectionStatements.push(
            closure.section,
            t.variableDeclaration(branch ? "let" : "const", [
              t.variableDeclarator(identifier, branch ? null : set),
            ]),
          );
          if (branch) {
            // The set also tells value writes that the branch ran.
            branchSubscribers.set(branch, identifier);
            htmlSectionStatements.push(
              branch,
              t.expressionStatement(
                t.assignmentExpression("||=", identifier, set),
              ),
            );
          }
          writeSlot(closureScopes, identifier);
        }

        const closureIndex = getDynamicClosureIndex(closure, section);
        if (closureIndex) {
          writeSlot(
            findSlot(closure, SlotKind.ClosureSignalIndex, section),
            t.numericLiteral(closureIndex),
          );
        }

        const closureScopesReason = closureScopes?.reason;
        const subscribeArg = isGuardedReason(closureScopesReason)
          ? getExprIfWritten(
              closure.section,
              closureScopesReason,
              identifier,
              ownSectionReason,
            )
          : identifier;
        // No call writes the subscriber set: the scope joins none.
        if (subscribeArg) {
          if (subscribeArg === identifier) {
            linkedWithScope = true;
          } else {
            linkReasons = sourcesUtil.add(linkReasons, closureScopesReason!);
          }
          addWriteScopeBuilder(section, (expr) => {
            const resumeId = getClosureSubscribeId(section, closure);
            return callRuntime(
              "_subscribe",
              subscribeArg,
              expr,
              resumeId,
              resumeId && getSectionMarkerGuard(),
            );
          });
        }
      }
      if (branch && getWriteBit(closure.section, getWriteReason(closure)) === 1)
        closureWriteConditions.set(closure, getBranchRenderCondition(branch));
    }
  });

  // Effects carry no order (CONTEXT.md Effect), so neither this loop's direction
  // nor its place after the section's body holds one.
  for (let i = allSignals.length; i--;) {
    if (allSignals[i].hasHTMLEffect) {
      const signalRefs = allSignals[i].referencedBindings;
      body.push(
        t.expressionStatement(
          callRuntime(
            "_script",
            scopeIdIdentifier,
            t.stringLiteral(getResumeRegistryId(section, signalRefs)),
            getSectionMarkerGuard(),
          ),
        ),
      );
    }
  }

  const debug = !isOptimize();
  const pendingProperties = getScopeProperties(section);
  const scopeProperties: t.ObjectProperty[] = [];
  const ifWritten = (reason: Reason, expr: t.Expression) =>
    getExprIfWritten(section, reason, expr, ownSectionReason);

  let debugVars: t.ObjectProperty[] | undefined;
  const writeBinding = (binding: Binding) => {
    const reason = getWriteReason(binding);
    if (!reason) return;
    const accessor = getScopeAccessor(binding);
    pendingProperties.delete(accessor);
    const value = ifWritten(
      reason,
      andGuard(
        binding.closureSections && closureWriteConditions.get(binding),
        getDeclaredBindingExpression(binding),
      ),
    );
    if (value) scopeProperties.push(toObjectProperty(accessor, value));

    if (debug) {
      const { root, access } = getDebugAccess(binding, false, toAccess);
      const locExpr = root.loc && t.stringLiteral(getDebugLoc(root.loc));
      (debugVars ||= []).push(
        toObjectProperty(
          getScopeAccessor(binding),
          root !== binding
            ? t.arrayExpression(
                locExpr
                  ? [t.stringLiteral(root.name + access), locExpr]
                  : [t.stringLiteral(root.name + access)],
              )
            : locExpr || t.numericLiteral(0),
        ),
      );
    }
  };

  forEach(section.bindings, (binding) => {
    if (binding.type !== BindingType.dom) {
      writeBinding(binding);
    }
  });

  if (section.parent) {
    const ownerAccessor = getAccessorProp().Owner;
    const ownerReason = findSectionSlot(section, SlotKind.Owner)?.reason;
    if (ownerReason) {
      pendingProperties.delete(ownerAccessor);
      const owner =
        !isOwnerResumedByMarker(section) &&
        ifWritten(
          ownerReason,
          callRuntime("_scope_with_id", getScopeIdIdentifier(section.parent)),
        );
      if (owner) scopeProperties.push(toObjectProperty(ownerAccessor, owner));
    }
  }

  for (const [key, { expression, reason }] of pendingProperties) {
    const value = ifWritten(reason, expression);
    if (value) scopeProperties.push(toObjectProperty(key, value));
  }

  if (sectionReason) {
    for (const prop of scopeProperties) {
      if (
        prop.key.type === "Identifier" &&
        prop.value.type === "Identifier" &&
        prop.key.name === prop.value.name
      ) {
        prop.shorthand = true;
      }
    }

    const writeScopeArgs: t.Expression[] = [
      scopeIdIdentifier,
      t.objectExpression(scopeProperties),
    ];

    if (debug) {
      writeScopeArgs.push(
        t.stringLiteral(getFile().opts.filenameRelative as string),
        section.loc && section.loc.start.line != null
          ? t.stringLiteral(getDebugLoc(section.loc))
          : t.numericLiteral(0),
      );

      for (const [accessor, varLoc] of getSectionDebugVars(section)) {
        (debugVars ||= []).push(
          toObjectProperty(accessor, t.valueToNode(varLoc)),
        );
      }

      if (debugVars) {
        writeScopeArgs.push(t.objectExpression(debugVars));
      }
    }

    const write = getExprIfWritten(
      section,
      sectionReason,
      writeScopeBuilders
        .get(section)
        .reduce<t.Expression>(
          buildScopeWrite,
          callRuntime("_scope", ...writeScopeArgs),
        ),
    );
    if (write) body.push(t.expressionStatement(write));
  }

  // The walker places a scope whose marker it visits, so a section that always
  // writes one needs no link; a dynamic marker guards it, none writes it plain.
  if (!markerAlwaysWritten && !isBranchAlwaysMarked(section)) {
    let link: t.Expression | undefined;
    if (section.hasAbortSignal) {
      // An abort signal's effect always ships.
      link = callRuntime("_resume_branch", scopeIdIdentifier);
    } else if (
      sectionReason &&
      !sourcesUtil.has(nodeReasons, sectionReason) &&
      isWrittenWithoutAny(ownSectionReason, nodeReasons)
    ) {
      // The rest ship with the scope write, unless a marker placing the scope is written whenever
      // they are. A link reason, a closure's sources, has params of its section or above only.
      const reasons = sourcesUtil.filter(
        sourcesUtil.difference(linkReasons, nodeReasons),
        isWrittenWithoutAny,
        nodeReasons,
      );
      // The scope write's guard implies a link guard that tests every param it tests.
      const guard =
        linkedWithScope || !isWrittenWithoutAny(ownSectionReason, reasons)
          ? undefined
          : getWriteGuardForAny(section, reasons, true);
      if (guard?.type !== "NumericLiteral") {
        const call = callRuntime("_resume_branch", scopeIdIdentifier);
        link = getExprIfWritten(section, sectionReason, andGuard(guard, call));
      }
    }
    if (link) {
      const guard = getSectionMarkerGuard()!;
      body.push(
        t.expressionStatement(
          guard.type === "NumericLiteral"
            ? link
            : t.logicalExpression("||", guard, link),
        ),
      );
    }
  }

  const additionalStatements = htmlSectionStatements.get(section);
  if (body.length || additionalStatements.length) {
    body.unshift(
      t.variableDeclaration("const", [
        t.variableDeclarator(scopeIdIdentifier, callRuntime("_scope_id")),
      ]),
      ...additionalStatements,
    );
  }

  forEach(section.bindings, pushAssertHoist, body);

  if (section.returnValueExpr) {
    body.push(t.returnStatement(getReturnValueIdentifier(section)));
  }
}

const closureWriteConditions = createOutputMap<Binding, t.Expression | false>();

const branchSubscribers = createOutputSectionValue<t.Identifier | undefined>();
const closureBranches = createOutputMap<
  Binding,
  ReturnType<typeof getClosureBranch>
>();

// A skipped branch needs no subscriber set. If it opens on the client,
// subscribeToScopeSet creates one when the first scope subscribes.
function getClosureBranch(binding: Binding) {
  const owner = binding.section;
  if (binding.aliases || binding.propertyAliases) return false;
  let branch = first(binding.closureSections!);
  while (branch.parent !== owner) branch = branch.parent!;
  if (!isOptionalBranch(branch)) return false;
  for (const read of binding.reads!.keys()) {
    if (!isSameOrAncestorSection(branch, read.section)) return false;
  }
  return branch;
}

const getBranchRenderCondition = createOutputSectionRecord((branch) => {
  const canRender = getMarkerGuard(branch.branch!.tag.nodeBinding);
  // An unconditional marker lets every caller render this branch on the client.
  if (canRender === undefined) return false;
  let didRender = branchSubscribers.get(branch);
  if (!didRender) {
    didRender = generateUidIdentifier("rendered");
    htmlSectionStatements.push(
      branch.parent!,
      t.variableDeclaration("let", [t.variableDeclarator(didRender)]),
    );
    htmlSectionStatements.push(
      branch,
      t.expressionStatement(
        t.assignmentExpression("=", didRender, t.numericLiteral(1)),
      ),
    );
  }
  return canRender.type === "NumericLiteral"
    ? didRender
    : t.logicalExpression("||", canRender, didRender);
});

function isAlwaysWritten(reason: Reason, section: Section) {
  return getWriteBit(section, reason) === 1;
}

function pushAssertHoist(binding: Binding, body: t.Statement[]) {
  const assertHoist =
    binding.hoists &&
    binding.type !== BindingType.dom &&
    callDebugRuntime("_debug_assert_hoist", t.identifier(binding.name));
  if (assertHoist) body.push(t.expressionStatement(assertHoist));
}

function replaceRenderNode(node: t.Node, parent?: t.Node, signal?: Signal) {
  return (
    replaceAssignedNode(node) ||
    replaceBindingReadNode(node, parent, signal) ||
    replaceRegisteredFunctionNode(node)
  );
}

function replaceEffectNode(node: t.Node, parent?: t.Node) {
  return replaceAssignedNode(node) || replaceBindingReadNode(node, parent);
}

function replaceBindingReadNode(
  node: t.Node,
  parent?: t.Node,
  signal?: Signal,
) {
  switch (node.type) {
    case "Identifier":
    case "MemberExpression":
    case "OptionalMemberExpression": {
      return getReadReplacement(node, parent, signal);
    }
    case "CallExpression":
    case "OptionalCallExpression": {
      const { extra } = node.callee;

      if (extra?.read) {
        const { binding, hoistSection } = extra.read;

        if (binding.type === BindingType.dom && !hoistSection) {
          const replacement = createScopeReadExpression(binding, extra.section);
          return callDebugRuntime("_debug_el_read", replacement) || replacement;
        } else if (hoistSection && hoistSection !== true) {
          node.callee = t.callExpression(
            getBindingGetterIdentifier(binding, hoistSection),
            [getScopeExpression(extra.section!, hoistSection)],
          );
        }
      }
      break;
    }
  }
}

const updateExpressions = new WeakSet<t.Node>();
function replaceAssignedNode(node: t.Node): t.Node | undefined {
  switch (node.type) {
    case "ExpressionStatement": {
      if (
        node.expression.type === "BinaryExpression" &&
        updateExpressions.delete(node.expression)
      ) {
        node.expression = node.expression.left as t.Expression;
      }

      if (
        node.expression.type === "CallExpression" &&
        updateExpressions.delete(node.expression)
      ) {
        node.expression.callee = node.expression
          .arguments[0] as t.MemberExpression;
        node.expression.arguments = [node.expression.arguments[1]];
      }
      break;
    }
    case "UpdateExpression": {
      const { extra } = node.argument;
      if (isAssignedBindingExtra(extra)) {
        // `+` applies `ToNumber` so a string tag variable increments numerically;
        // a bigint one throws either way and is deliberately unsupported here.
        let builtAssignment = getBuildAssignment(extra)?.(
          extra.section,
          t.binaryExpression(
            node.operator === "++" ? "+" : "-",
            t.unaryExpression(
              "+",
              createScopeReadExpression(extra.assignment, extra.section),
            ),
            t.numericLiteral(1),
          ),
        );
        if (builtAssignment) {
          if (!node.prefix) {
            builtAssignment = t.binaryExpression(
              node.operator === "++" ? "-" : "+",
              builtAssignment,
              t.numericLiteral(1),
            );
            updateExpressions.add(builtAssignment);
          }

          return builtAssignment;
        }
      }
      break;
    }
    case "AssignmentExpression":
      switch (node.left.type) {
        case "Identifier": {
          const { extra } = node.left;
          if (isAssignedBindingExtra(extra)) {
            const { operator } = node;
            const shortCircuits =
              operator === "||=" || operator === "&&=" || operator === "??=";
            const readAssigned = () =>
              createScopeReadExpression(extra.assignment, extra.section);
            const builtAssignment = getBuildAssignment(extra)?.(
              extra.section,
              operator === "=" || shortCircuits
                ? node.right
                : t.binaryExpression(
                    operator.slice(0, -1) as t.BinaryExpression["operator"],
                    readAssigned(),
                    node.right,
                  ),
            );

            if (builtAssignment) {
              // Short circuits as the source does, so the setter — and any
              // `valueChange` it calls — is skipped when the read decides.
              return shortCircuits
                ? t.logicalExpression(
                    operator.slice(0, -1) as t.LogicalExpression["operator"],
                    readAssigned(),
                    builtAssignment,
                  )
                : builtAssignment;
            }
          }

          return (
            extra?.assignment &&
            withLeadingComment(node.right, getDebugNames(extra.assignment))
          );
        }
        case "ArrayPattern":
        case "ObjectPattern": {
          let params: undefined | t.Identifier[];
          let assignments: undefined | t.Expression[];
          forEachIdentifier(node.left, (id) => {
            const { extra } = id;
            if (!extra?.assignment) return;
            // Now a param of the arrow below, which a render value's replace
            // walks again (and copies), so it must not read as the tag variable.
            id.extra = undefined;
            if (isAssignedBindingExtra(extra)) {
              const buildAssignment = getBuildAssignment(extra);
              if (buildAssignment) {
                const uid = generateUid(id.name);
                const builtAssignment = buildAssignment(
                  extra.section,
                  t.identifier(uid),
                );
                if (builtAssignment) {
                  id.name = uid;
                  (params ||= []).push(t.identifier(uid));
                  (assignments ||= []).push(builtAssignment);
                  return;
                }
              }
            }

            (params ||= []).push(t.identifier(id.name));
          });
          if (assignments || params) {
            const resultId = generateUid("result");
            return t.callExpression(
              t.arrowFunctionExpression(
                [t.identifier(resultId), ...(params || [])],
                t.sequenceExpression([
                  t.assignmentExpression(
                    "=",
                    node.left,
                    t.identifier(resultId),
                  ),
                  ...(assignments || []),
                  t.identifier(resultId),
                ]),
              ),
              [node.right],
            );
          }
          break;
        }
      }
      break;
  }
}

// A pruned change binding (an ancestor is already tracked) reads through the
// nearest kept ancestor's property chain.
function getChangeHandlerRead(
  binding: Binding,
  section: Section,
): t.Expression {
  return binding.pruned && binding.property !== undefined && binding.aliasOf
    ? toMemberExpression(
        getChangeHandlerRead(binding.aliasOf, section),
        binding.property,
      )
    : // Through the scope, never the signal's param an inner name may shadow.
      toMemberExpression(
        getScopeExpression(section, binding.section),
        getScopeAccessor(binding),
      );
}

function getBuildAssignment(extra: AssignedBindingExtra) {
  const { assignmentTo, assignment } = extra;
  if (assignmentTo) {
    return (section: Section, value: t.Expression) => {
      const replacement = callRuntime(
        "_call",
        getChangeHandlerRead(assignmentTo, section),
        value,
      );
      updateExpressions.add(replacement);
      return replacement;
    };
  }

  return getSignal(assignment.section, assignment).buildAssignment;
}

const registeredFns = createOutputArray<{
  node: t.Function;
  extra: RegisteredFnExtra;
}>();
export function replaceRegisteredFunctionNode(node: t.Node) {
  switch (node.type) {
    case "ClassMethod":
    case "ClassPrivateMethod":
    case "ObjectMethod": {
      const replacement = registerFnExpression(node);
      return replacement && replaceMethodNode(node, replacement);
    }
    case "ArrowFunctionExpression":
    case "FunctionExpression":
      return registerFnExpression(node);
    case "FunctionDeclaration": {
      const replacement = registerFnExpression(node);
      return (
        replacement &&
        t.variableDeclaration("const", [
          t.variableDeclarator(node.id!, replacement),
        ])
      );
    }
  }
}

function registerFnExpression(node: t.Function) {
  const { extra } = node;
  if (isRegisteredFnExtra(extra)) {
    const id = extra.name;
    const referencesScope = extra.referencesScope;
    const referencedLocals = extra.referencedLocalBindingsInFunction;
    if (isOutputHTML() && isScopeBoundFn(extra)) {
      // Reading this render's scope or locals, it registers where it is created.
      const fn = simplifyFunction(node) as
        | t.FunctionExpression
        | t.ArrowFunctionExpression;
      const registryId = t.stringLiteral(extra.registryId);
      const scopeId = referencesScope && getScopeIdIdentifier(extra.section);
      if (!referencedLocals) {
        return callRuntime("_resume_scoped", fn, registryId, scopeId);
      }
      // Locals only exist while this render runs, so they're written into a
      // dedicated scope the client reads them back out of on resume.
      const properties: t.ObjectExpression["properties"] = [];
      forEach(referencedLocals, pushLocalProperty, properties);
      return callRuntime(
        "_resume_locals",
        fn,
        registryId,
        t.objectExpression(properties),
        scopeId,
      );
    }

    registeredFns.push({ node, extra });
    if (referencedLocals) {
      // The argument mirrors the locals scope `_resume_locals` serializes.
      const properties: t.ObjectExpression["properties"] = [];
      if (referencesScope) {
        properties.push(
          t.objectProperty(
            t.identifier(getAccessorProp().Owner),
            scopeIdentifier,
          ),
        );
      }
      forEach(referencedLocals, pushLocalProperty, properties);
      return t.callExpression(t.identifier(id), [
        t.objectExpression(properties),
      ]);
    } else if (referencesScope) {
      return t.callExpression(t.identifier(id), [scopeIdentifier]);
    } else {
      return t.identifier(id);
    }
  }
}

export function pushLocalProperty(
  binding: Binding,
  properties: t.ObjectExpression["properties"],
) {
  properties.push(
    toObjectProperty(
      getLocalsScopeAccessor(binding),
      getDeclaredBindingExpression(binding),
    ),
  );
}

function appendBindingKey(name: string, binding: Binding, section: Section) {
  return `${name}_${binding.name}#${binding.section === section ? "" : binding.section.id + ":"}${binding.id}`;
}

// State a resumed handler or effect can assign, which queues the scope's render.
function isClientAssignedLet(binding: Binding) {
  return binding.type === BindingType.let && hasResumableAssignment(binding);
}

function getDebugLoc({ start }: t.SourceLocation) {
  return `${start.line}:${start.column + 1}`;
}
