import * as t from "@marko/compiler/types";

import { UpdatesFrom } from "../../common/types";
import {
  type Binding,
  bindingUtil,
  compareReferences,
  getDebugNames,
  getDebugNamesAsIdentifier,
} from "./bindings";
import { createOutputMemo } from "./cyclic-memo";
import { generateUid, ensureSharedUid } from "./generate-uid";
import { isPatch } from "./marko-config";
import { first, reduce, reduceWhile, some } from "./optional";
import { getPatchKeyedReason, hasPatchKeyedNodes } from "./patch/decisions";
import { patchFillsSection } from "./patch/structure";
import { getCallUpdatesFrom } from "./patch/writers";
import {
  isGuardedReason,
  mapBodyParams,
  type Reason,
  type Reasons,
} from "./reasons";
import { callRuntime, type HTMLRuntimeHelpers } from "./runtime";
import {
  findParamReasonGroupIndex,
  getParamReasonGroupIndex,
  getScopeIdIdentifier,
  isOnlyCalled,
  isOptionalBranch,
  isSameOrAncestorSection,
  type ParamReasonGroup,
  reduceParamGroups,
  type Section,
} from "./sections";
import { findSectionSlot, findSlot, type Slot, SlotKind } from "./slots";
import { ALWAYS, mergeSources, type Sources } from "./sources";
import { createOutputSectionRecord } from "./state";
import { withLeadingComment } from "./with-comment";

// The runtime checks a section's guard for a param reason group calls, by the
// prefix their shared guards are named with.
const groupCheckPrefixes = {
  _write_guard: "wg",
  _write_if: "wi",
  // A patch build's checks of the mask alone,
  _client_guard: "cg",
  _server_guard: "sg",
  _updates_from: "uf",
  // and of the render context too, which is fixed only within one body.
  _filled_guard: "fg",
  _unfilled_if: "ui",
  _client_renders: "cr",
} satisfies Partial<Record<HTMLRuntimeHelpers, string>>;
export type GroupCheck = keyof typeof groupCheckPrefixes;
type MaskCheck = Exclude<
  GroupCheck,
  "_filled_guard" | "_unfilled_if" | "_client_renders"
>;

// The sources no caller gates (`hasUngatedSource`) are one group, which no mask holds: only a
// patch changes them, so every render passes it the server's constant.
export const UNGATED = 0;
// A group a check asks of: a section's param group, or the ungated group.
export type Group = CallerGroup | typeof UNGATED;
export type CallerGroup = [section: Section, params: ParamReasonGroup];

// Keyed by param reason group: a section's guard for a set of params is
// that group's check, whatever else the reason reads.
interface GuardShares {
  names: Map<ParamReasonGroup, string>;
  pending: Map<ParamReasonGroup, t.ParenthesizedExpression>;
}

interface SharedGuards {
  shares: Map<GroupCheck, GuardShares>;
  declarators: t.VariableDeclarator[];
}

const getSectionGuards = createOutputSectionRecord<
  SharedGuards & {
    /** The statement consuming the reason, once a body has it. */
    statement: t.Statement | undefined;
  }
>((section) => ({
  shares: new Map(),
  declarators: [
    t.variableDeclarator(
      scopeReasonIdentifier(section),
      callRuntime("_scope_reason"),
    ),
  ],
  statement: undefined,
}));

// A body's checks of the render context (whether a page renders, and for groups
// of the bodies around it), shared beside its scope id.
const getBodyGuards = createOutputSectionRecord<
  SharedGuards & { page: boolean }
>((section) => ({
  shares: new Map(),
  declarators: [
    t.variableDeclarator(
      getScopeIdIdentifier(section),
      callRuntime("_scope_id"),
    ),
  ],
  page: false,
}));

// Packs groups' 2-bit values into a call site's reason (a keyed object past
// 15 groups); one known `0` still makes the reason an explicit `0`.
export function buildGroupMask(
  groups: { value: number | t.Expression | undefined; names: string }[],
): t.Expression | undefined {
  let mask = 0;
  let maskNames = "";
  let dynamic: t.Expression | undefined;
  const props: t.ObjectExpression["properties"] = [];
  let needsObject = false;
  let any = false;
  for (let i = 0; i < groups.length; i++) {
    const { value, names } = groups[i];
    if (value === undefined) continue;
    any = true;
    if (value === 0) continue;
    if (i >= 15) {
      needsObject = true;
    } else if (typeof value === "number") {
      mask |= value << (1 + 2 * i);
      if (names) maskNames += maskNames ? ` | ${names}` : names;
    } else {
      const shifted = t.binaryExpression(
        "<<",
        value,
        withLeadingComment(t.numericLiteral(1 + 2 * i), names),
      );
      dynamic = dynamic ? t.binaryExpression("|", dynamic, shifted) : shifted;
    }
    props.push(
      t.objectProperty(
        withLeadingComment(t.numericLiteral(i), names),
        typeof value === "number" ? t.numericLiteral(value) : value,
      ),
    );
  }
  if (needsObject) return t.objectExpression(props);
  if (!any) return;
  const literal = mask
    ? withLeadingComment(t.numericLiteral(mask), maskNames)
    : undefined;
  return literal && dynamic
    ? t.binaryExpression("|", literal, dynamic)
    : literal || dynamic || t.numericLiteral(0);
}

// Every section body consumes (and clears) its caller's reason; it binds it,
// with its shared guards, only when a guard is dynamic.
export function getScopeReasonStatement(section: Section): t.Statement {
  if (hasGuardedReason(section)) {
    const guards = getSectionGuards(section);
    return (guards.statement = t.variableDeclaration(
      "const",
      guards.declarators,
    ));
  }
  const statement = t.expressionStatement(callRuntime("_scope_reason"));
  // A patch body's param writes follow it.
  if (isPatch()) getSectionGuards(section).statement = statement;
  return statement;
}

// The statement consuming the section's reason, once its body has one.
export function getEmittedReasonStatement(section: Section) {
  return getSectionGuards(section).statement;
}

// The statement claiming a body's scope id, with the checks it shares there.
export function getScopeIdStatement(section: Section) {
  return t.variableDeclaration("const", getBodyGuards(section).declarators);
}

// A binding's write reason: whether, and under which guard, the server
// writes it (also where a patch keys an entry on it).
export function getWriteReason(binding: Binding) {
  return getSlotWriteReason(findSlot(binding));
}

// Keying the child for a patch alone does not resume its returned variable.
export function isChildScopeResumed(scope: Binding) {
  return isEverWritten(scope.section, findSlot(scope)?.reason);
}

// The guard a node's resume marker writes under, from its slot's write reason:
// none where it always writes.
export function getMarkerGuard(nodeBinding: Binding) {
  return getWriteGuard(nodeBinding.section, getWriteReason(nodeBinding), true);
}

// Whether a node's resume marker is ever written: its guard isn't the constant never.
export function isMarkerWritten(nodeBinding: Binding) {
  return getWriteBit(nodeBinding.section, getWriteReason(nodeBinding)) !== 0;
}

// A branch's write reason: whether the server writes the scope it resumes.
export function getBranchWriteReason(section: Section) {
  return getSlotWriteReason(findSectionSlot(section, SlotKind.Branch));
}

// The reason a slot writes with (its write reason): its reason, and what a patch
// keying an entry on it reads.
export function getSlotWriteReason(slot: Slot | undefined) {
  return slot && mergeSources(getPatchKeyedReason(slot), slot.reason);
}

// A scope is written when any slot in it is, a patch-keyed node's included.
export function getSectionWriteReason(section: Section) {
  return isPatch() && hasPatchKeyedNodes(section)
    ? mergeSources(ALWAYS, section.reason)
    : section.reason;
}

// Resume joins a branch to its parent at the marker its tag writes wherever the
// client reads its node, which also resumes the branch.
export function isBranchAlwaysMarked(section: Section) {
  return (
    isOptionalBranch(section) &&
    getWriteBit(
      section.parent!,
      getWriteReason(section.branch.tag.nodeBinding),
    ) === 1
  );
}

export function getWriteGuard(
  section: Section,
  reason: undefined | Reason,
  omitUnconditional: boolean,
) {
  if (!isDynamicWriteGuard(section, reason)) {
    if (!reason) return t.numericLiteral(0);

    return omitUnconditional
      ? undefined
      : withLeadingComment(
          t.numericLiteral(1),
          getDebugNames(reason.always ? undefined : reason.state),
        );
  }

  const bit = getGroupsBit(reason, "_write_guard");
  if (bit !== undefined) {
    return bit && omitUnconditional ? undefined : t.numericLiteral(bit);
  }
  return getDynamicGuard(section, reason, "_write_guard");
}

export function getWriteGuardForAny(
  section: Section,
  reasons: undefined | Reasons,
  omitUnconditional: boolean,
) {
  if (!Array.isArray(reasons)) {
    return getWriteGuard(section, reasons, omitUnconditional);
  }

  // A member always written decides before any dynamic guard is built (and
  // shared); one never written adds nothing.
  for (const reason of reasons) {
    if (getWriteBit(section, reason) === 1) {
      return omitUnconditional
        ? undefined
        : withLeadingComment(t.numericLiteral(1), getDebugNames(reason.state));
    }
  }

  return (
    reduce(reasons, orWriteGuard, undefined, section) || t.numericLiteral(0)
  );
}

// The first pass ruled out unconditional writes. A reason with no written
// group adds nothing.
function orWriteGuard(
  expr: t.Expression | undefined,
  reason: Reason,
  section: Section,
) {
  return getGroupsBit(reason, "_write_guard") === 0
    ? expr
    : orGuard(expr, getDynamicGuard(section, reason, "_write_guard"));
}

// Whether `reason` is unguarded, or reads a written group that no reason of `reasons` reads: the
// ungated one (`$global`), or one by a param none reads, in a written group or not. A check ors
// its params', so only `false` is exact.
export function isWrittenWithoutAny(
  reason: undefined | Reason,
  reasons: undefined | Reasons,
) {
  return (
    !isGuardedReason(reason) ||
    reduceParamGroups(
      reason.param,
      orWrittenWithoutAny,
      !!reason.global && !some(reasons, readsGlobal),
      reasons,
    )
  );
}

function orWrittenWithoutAny(
  without: boolean,
  section: Section,
  group: ParamReasonGroup,
  reasons: undefined | Reasons,
) {
  return (
    without ||
    (getStaticGroupBit(section, group, "_write_if") !== 0 &&
      reduceWhile(reasons, dropNamedParams, group) !== undefined)
  );
}

// The params of `rest` that `reason` does not name, by a sorted walk: `rest` itself when
// none drop, `undefined` once each is named.
function dropNamedParams(rest: ParamReasonGroup, reason: Reason) {
  return bindingUtil.difference(rest, reason.param);
}

function readsGlobal(reason: Reason) {
  return reason.global;
}

// The expression where the server writes it: `undefined` where it never does. Inside a write for
// `within`, a reason as its own section guards it, it takes no guard that write's guard implies.
// The slot it writes, if one, says whether a changed `$global` key's re-run reads it.
export function getExprIfWritten(
  section: Section,
  reason: undefined | Reason,
  expr: t.Expression,
  within?: Reason,
  slot?: Slot,
) {
  const ownReason = mapBodyParams(section, reason);
  if (!isGuardedReason(ownReason)) {
    return ownReason && expr;
  }

  const bit = getGroupsBit(ownReason, "_write_if");
  if (bit !== undefined) return bit ? expr : undefined;
  // A scope's own `$global` write holds on every page, so it implies none that tests structure.
  return within &&
    !(within.global && isUnfilledRead(section, slot)) &&
    !isWrittenWithoutAny(within, ownReason)
    ? expr
    : andGuard(getDynamicGuard(section, ownReason, "_write_if", slot), expr);
}

// Each group's check or-ed, the ungated group's (`$global`) first, which a page writes for a slot
// its re-run reads where that is unpatched.
function getDynamicGuard(
  section: Section,
  reason: Reason,
  check: "_write_guard" | "_write_if",
  slot?: Slot,
) {
  const paramGuard = reduceParamGroups(
    reason.param,
    orGroupCheck,
    undefined,
    check,
  );
  if (!reason.global) return paramGuard!;
  const page = getGroupCheck(section, UNGATED, check);
  const ungated = isUnfilledRead(section, slot)
    ? andGuard(page, getGroupCheck(section, UNGATED, "_unfilled_if"))
    : page;
  return paramGuard ? orGuard(ungated, paramGuard) : ungated;
}

// A slot a changed `$global` key's re-run reads, where a patch fills the section unless its
// structure is unpatched; elsewhere every render of it is unpatched.
function isUnfilledRead(section: Section, slot: Slot | undefined) {
  return !!slot?.globalRerun && patchFillsSection(section);
}

// Branch and boundary bodies declare no reason of their own; the nearest
// enclosing content body or the root does.
export function getReasonSection(section: Section) {
  let cur = section;
  while (cur.parent && cur.branch) cur = cur.parent;
  return cur;
}

// A page render's gate, for what a page and a patch render pass differently:
// a known child's group arguments, content locals, the ungated group.
export function scopePageIdentifier(section: Section) {
  const state = getBodyGuards(section);
  const id = t.identifier(ensureSharedUid(`scope${section.id}_page`, section));
  if (!state.page) {
    state.page = true;
    state.declarators.push(
      t.variableDeclarator(t.cloneNode(id), callRuntime("_page_render")),
    );
  }
  return id;
}

// A group's runtime check arguments: its section's reason and its index.
export function getGroupArgs(
  section: Section,
  group: ParamReasonGroup,
  index = getParamReasonGroupIndex(section, group),
): [t.Expression, t.Expression] {
  return [
    scopeReasonIdentifier(section),
    withLeadingComment(t.numericLiteral(index), getDebugNames(group)),
  ];
}

// Whether the server ever writes what the reason guards, where `section` reads it.
export function isEverWritten(section: Section, reason: undefined | Reason) {
  const ownReason = mapBodyParams(section, reason);
  return isGuardedReason(ownReason)
    ? getGroupsBit(ownReason, "_write_if") !== 0
    : !!ownReason;
}

// Whether only a changed `$global` key leads client code to read what the reason guards: the
// ungated group alone writes it (no state, `always` or written param group).
export function isGlobalOnlyRead(section: Section, reason: undefined | Reason) {
  const ownReason = mapBodyParams(section, reason);
  return (
    isGuardedReason(ownReason) &&
    !!ownReason.global &&
    reduceParamGroups(ownReason.param, addGroupBit, 0, "_write_if") === 0
  );
}

// Whether a guard on `reason` in a known tag's template writes for every render
// of `call`: always there, or by a param group it always passes.
export function isWrittenForCall(
  section: Section,
  reason: undefined | Reason,
  call: t.MarkoTagExtra,
) {
  return (
    getWriteBit(section, reason) === 1 ||
    (!!call.childScopeBinding &&
      isDynamicWriteGuard(section, reason) &&
      reduceParamGroups(reason.param, orAlwaysPassedGroup, false, call))
  );
}

// The call's scope binding sits in the call's section, where its group slots are keyed.
function orAlwaysPassedGroup(
  written: boolean,
  groupSection: Section,
  group: ParamReasonGroup,
  call: t.MarkoTagExtra,
) {
  if (written || groupSection !== call.childSection) return written;
  const scope = call.childScopeBinding!;
  return (
    getWriteBit(
      scope.section,
      findSlot(scope, SlotKind.ParamGroup, scope.section, group)?.reason,
    ) === 1
  );
}

// The constant a reason's guard folds to: `0` unwritten, `1` always written.
export function getWriteBit(section: Section, reason: undefined | Reason) {
  return isDynamicWriteGuard(section, reason)
    ? getGroupsBit(reason, "_write_guard")
    : reason
      ? 1
      : 0;
}

// `1` where some group's `check` always holds, `0` where every group's never does: the
// ungated group's (`$global`), then each param group's.
function getGroupsBit(reason: Sources, check: GroupCheck) {
  return reduceParamGroups(
    reason.param,
    addGroupBit,
    reason.global ? getGroupBit(UNGATED, check) : (0 as number | undefined),
    check,
  );
}

function addGroupBit(
  bit: number | undefined,
  section: Section,
  group: ParamReasonGroup,
  check: GroupCheck,
) {
  const groupBit = getStaticGroupBit(section, group, check);
  return bit === 1 || groupBit === 1
    ? 1
    : bit === 0 && groupBit === 0
      ? 0
      : undefined;
}

function orGroupCheck(
  expr: t.Expression | undefined,
  section: Section,
  group: ParamReasonGroup,
  check: MaskCheck,
) {
  return orGuard(expr, getOrShareSectionGuard(section, group, check));
}

// A check folded to `1` holds always, so the guard does; one folded to `0` adds nothing.
export function orGuard(guard: t.Expression | undefined, other: t.Expression) {
  return !guard || isNever(guard) || isAlways(other)
    ? other
    : isNever(other) || isAlways(guard)
      ? guard
      : t.logicalExpression("||", guard, other);
}

// A guard folded to `1` holds always and one folded to `0` never; what is never stays so.
export function andGuard(
  guard: t.Expression | undefined | false,
  expr: t.Expression,
) {
  return !guard || isAlways(guard) || isNever(expr)
    ? expr
    : isNever(guard)
      ? guard
      : t.logicalExpression("&&", guard, expr);
}

// The guarded expression where it ever holds: none where a guard folds to never.
export function ifEver(expr: t.Expression | undefined | false) {
  return expr && !isNever(expr) ? expr : undefined;
}

// A guard's negation, folded where the guard is.
export function notGuard(guard: t.Expression) {
  return isAlways(guard)
    ? t.numericLiteral(0)
    : isNever(guard)
      ? t.numericLiteral(1)
      : t.unaryExpression("!", guard);
}

export function isNever(guard: t.Expression) {
  return guard.type === "NumericLiteral" && guard.value === 0;
}

export function isAlways(guard: t.Expression) {
  return guard.type === "NumericLiteral" && guard.value === 1;
}

// A check of the mask alone, shared beside its group's reason.
export function getOrShareSectionGuard(
  section: Section,
  params: ParamReasonGroup,
  check: MaskCheck,
): t.Expression {
  return shareGroupCheck(getSectionGuards(section), section, params, check);
}

// A check `section` evaluates of a group of `groupSection`: one also reading the
// render context shares only within that body, beside its own reason or scope id.
function getOrShareGroupCheck(
  section: Section,
  groupSection: Section,
  params: ParamReasonGroup,
  check: GroupCheck,
) {
  return shareGroupCheck(
    section === groupSection ||
      (check !== "_filled_guard" &&
        check !== "_unfilled_if" &&
        check !== "_client_renders")
      ? getSectionGuards(groupSection)
      : getBodyGuards(section),
    groupSection,
    params,
    check,
  );
}

// The first use stays inline; a second shares it through a declarator.
function shareGroupCheck(
  guards: SharedGuards,
  section: Section,
  params: ParamReasonGroup,
  check: GroupCheck,
): t.Expression {
  if (!section.paramReasonGroups) return scopeReasonIdentifier(section);
  const bit = getStaticGroupBit(section, params, check);
  if (bit !== undefined) return t.numericLiteral(bit);

  let tracking = guards.shares.get(check);
  if (!tracking) guards.shares.set(check, (tracking = createGuardShares()));
  const index = getParamReasonGroupIndex(section, params);
  const group = section.paramReasonGroups[index];
  const name = tracking.names.get(group);
  if (name) return t.identifier(name);

  const guard = callRuntime(check, ...getGroupArgs(section, params, index));
  const pending = tracking.pending.get(group);
  if (!pending) {
    const expr = t.parenthesizedExpression(guard);
    tracking.pending.set(group, expr);
    return expr;
  }

  const shared = generateUid(
    `${groupCheckPrefixes[check]}__${getDebugNamesAsIdentifier(params)}`,
  );
  tracking.names.set(group, shared);
  tracking.pending.delete(group);
  guards.declarators.push(t.variableDeclarator(t.identifier(shared), guard));
  pending.expression = t.identifier(shared);
  return t.parenthesizedExpression(t.identifier(shared));
}

// Whether the guard for a reason is a runtime mask rather than a constant.
export function isDynamicWriteGuard(
  section: Section,
  reason: undefined | Reason,
): reason is Sources & { state: undefined } {
  return (
    isGuardedReason(reason) && !some(reason.param, isOutsideSection, section)
  );
}

function isOutsideSection(param: Binding, section: Section) {
  return !isSameOrAncestorSection(param.section, section);
}

// The constant every call of a `<define>` body passes for its group (plain: its write bit; patch:
// where it updates from); none where calls differ or pass more, or params no guard groups.
function getStaticGroupValue(body: Section, group: ParamReasonGroup) {
  const index = findParamReasonGroupIndex(body, group);
  return index === -1
    ? undefined
    : getBodyGroupValue(body.paramReasonGroups![index]);
}

const getBodyGroupValue = createOutputMemo((group: ParamReasonGroup) => {
  const body = first(group).section;
  return isOnlyCalled(body) ? getCallsValue(body, group) : undefined;
}, undefined);

// What `check` returns for a group every call passes the same constant, where that
// decides it: in a plain build its write bit, in a patch build its value's answer.
function getStaticGroupBit(
  section: Section,
  group: ParamReasonGroup,
  check: GroupCheck,
) {
  const value = getStaticGroupValue(section, group);
  return value === undefined || !isPatch()
    ? value
    : getPatchCheckBit(check, value);
}

// What `check` returns for a group where its value decides it: the ungated group's is the server's.
export function getGroupBit(group: Group, check: GroupCheck) {
  return group === UNGATED
    ? getPatchCheckBit(check, UpdatesFrom.Server)
    : getStaticGroupBit(group[0], group[1], check);
}

// `check` of a group as `section` evaluates it: folded where the group's value decides it, else
// a param group's shared check, or the render context for the ungated group, which has no mask.
export function getGroupCheck(
  section: Section,
  group: Group,
  check: GroupCheck,
) {
  if (group !== UNGATED) {
    return getOrShareGroupCheck(section, group[0], group[1], check);
  }
  const bit = getGroupBit(group, check);
  return bit !== undefined
    ? t.numericLiteral(bit)
    : check === "_unfilled_if"
      ? callRuntime("_unfilled_if")
      : scopePageIdentifier(getReasonSection(section));
}

// What a patch build's check returns for a group's value, where that decides it; others
// also read whether a page renders, the whole mask or the render context.
export function getPatchCheckBit(check: GroupCheck, value: number) {
  switch (check) {
    case "_updates_from":
      return value;
    case "_client_guard":
      return value & UpdatesFrom.Client;
    case "_server_guard":
      return +(value === UpdatesFrom.Server);
    case "_unfilled_if":
      return value & UpdatesFrom.Client || (value ? undefined : 0);
    case "_filled_guard":
      return value ? +(value === UpdatesFrom.Server) : undefined;
    // Only a group the client updates is the client's alone, and only in a patch render.
    case "_client_renders":
      return value & UpdatesFrom.Client ? undefined : 0;
    // A contribution writes on a page and never in a patch render, so only none decides.
    case "_write_guard":
    case "_write_if":
      return value ? undefined : 0;
  }
}

// What every call passes in its mask for the group, where each passes the same constant:
// a plain call its write bit, a patch call where the group updates from.
function getCallsValue(body: Section, group: ParamReasonGroup) {
  const renderedBy = body.renderedBy!;
  let value: number | undefined;
  for (const call of Array.isArray(renderedBy) ? renderedBy : [renderedBy]) {
    const callSection = call.childScopeBinding.section;
    const reason = findSlot(
      call.childScopeBinding,
      SlotKind.ParamGroup,
      callSection,
      group,
    )?.reason;
    // A recursive call passing the group back (and no `$global` a patch
    // changes) passes the group's own value.
    if (
      isGuardedReason(reason) &&
      !reason.global &&
      !compareReferences(reason.param, group)
    ) {
      continue;
    }
    const callValue = isPatch()
      ? getCallUpdatesFrom(call, group)
      : getWriteBit(callSection, reason);
    if (
      callValue === undefined ||
      (value !== undefined && value !== callValue)
    ) {
      return;
    }
    value = callValue;
  }
  return value;
}

function createGuardShares(): GuardShares {
  return {
    names: new Map(),
    pending: new Map(),
  };
}

function hasGuardedReason(section: Section) {
  if (
    section.paramReasonGroups ||
    isGuardedReason(mapBodyParams(section, section.reason))
  ) {
    return true;
  }
  return section.slots.some(isConditionalSlot);
}

function isConditionalSlot(slot: Slot) {
  return isGuardedReason(mapBodyParams(slot.section, slot.reason));
}

function scopeReasonIdentifier(section: Section) {
  return t.identifier(ensureSharedUid(`scope${section.id}_reason`, section));
}
