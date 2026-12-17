import * as t from "@marko/compiler/types";

import { type Binding, BindingType, getAliasRoot } from "./bindings";
import { getAccessorProp } from "./get-accessor-enums";
import { getDeclaredBindingExpression } from "./get-declared-binding-expression";
import { isOutputDOM } from "./marko-config";
import { reduce, size } from "./optional";
import {
  getReferencedBindings,
  isRegisteredFnExtra,
  type ResolvedRead,
} from "./references";
import { callDebugRuntime, callRuntime, importRuntime } from "./runtime";
import {
  getLocalsScopeAccessor,
  getScopeAccessorLiteral,
} from "./scope-accessor";
import {
  createScopeReadExpression,
  getScopeExpression,
  localsIdentifier,
  scopeIdentifier,
} from "./scope-read";
import { type Section, sectionUtil } from "./sections";
import { getBindingGetterIdentifier, getSignals, type Signal } from "./signals";
import {
  getMemberExpressionPropString,
  toMemberExpression,
} from "./to-property-name";
import { withPreviousLocation } from "./with-previous-location";

export function getReadReplacement(
  node: t.Identifier | t.MemberExpression | t.OptionalMemberExpression,
  parent: t.Node | undefined,
  signal?: Signal,
) {
  if (
    isOutputDOM() &&
    node.type === "MemberExpression" &&
    !node.computed &&
    node.property.type === "Identifier" &&
    node.object.extra?.binding?.type === BindingType.global &&
    getReferencedBindings(node.object.extra.exprRoot)
  ) {
    // A debug build checks each `$global` key a signal reads, since a signal
    // re-runs against the resumed globals, which hold only serialized keys.
    const globalRead = callDebugRuntime(
      "_debug_global_read",
      node.object,
      t.stringLiteral(node.property.name),
    );
    if (globalRead) return globalRead;
  }

  const { extra } = node;
  if (!extra || extra.assignment) return;
  const { read, binding } = extra;

  if (!read) {
    if (!binding) {
      if (node.type === "Identifier" && node.name === "$signal") {
        // The server has no abort controller to read.
        return isOutputDOM()
          ? t.callExpression(importRuntime("$signal"), [
              scopeIdentifier,
              t.numericLiteral(extra.exprRoot!.abortId!),
            ])
          : callRuntime("_signal_read_error");
      }
    } else if (binding.type === BindingType.global) {
      // HTML reads the `$global` its program declares; the client reads the
      // scope's, keeping the extra its debug key check reads.
      if (isOutputDOM()) {
        const globals = toMemberExpression(
          scopeIdentifier,
          getAccessorProp().Global,
        );
        globals.extra = extra;
        return globals;
      }
    } else if (node.type === "Identifier" && node.name !== binding.name) {
      node.name = binding.name;
    }
    return;
  }

  if (read.hoistSection && extra.invoked) return;
  const base = isOutputDOM()
    ? getDOMReadBase(read, extra.section!, signal)
    : getHTMLReadBase(node, read);
  if (!base) return;

  const expr = reduce(read.properties, addMember, base);
  if (node.type === "Identifier" && expr.type === "Identifier") {
    node.name = expr.name;
    return;
  }

  // HTML's base mirrors the author's chain, so any member of it may match; a
  // DOM base is a scope slot, so only the properties read through it can.
  return getChainReplacement(
    node,
    parent,
    expr,
    isOutputDOM() ? size(read.properties) : Infinity,
  );
}

// What a DOM read stands for before its properties: a value from its scope.
function getDOMReadBase(
  read: ResolvedRead,
  section: Section,
  signal: Signal | undefined,
) {
  const { binding, properties, hoistSection } = read;
  if (read.localFn) {
    // A registered function receives its serialized locals scope; an inline
    // one keeps the lexical reference (following renames).
    return isRegisteredFnExtra(read.localFn)
      ? toMemberExpression(localsIdentifier, getLocalsScopeAccessor(binding))
      : t.identifier(binding.name);
  }

  const inlined = getSignals(section).get(binding)?.inline?.value;
  if (inlined) return t.cloneNode(inlined, true);

  if (signal?.referencedBindings === binding && !signal.storesValue) {
    return t.identifier(binding.canonical.name);
  }

  if (hoistSection === true) {
    return t.callExpression(
      getBindingGetterIdentifier(binding, binding.section),
      [getScopeExpression(section, binding.section)],
    );
  }

  if (hoistSection) {
    // Alias getters are never declared on section.bindings, so debug throws
    // where the optimized build reads `undefined`.
    return binding.aliasOf
      ? callDebugRuntime("_debug_hoist_read_error") || t.buildUndefinedNode()
      : t.callExpression(getBindingGetterIdentifier(binding, hoistSection), [
          getScopeExpression(section, hoistSection),
        ]);
  }

  if (properties === undefined && binding.type === BindingType.dom) return;

  return (
    (read.inOwnBody &&
      isChildReturnVar(binding) &&
      callDebugRuntime(
        "_debug_assert_init",
        getScopeExpression(section, binding.section),
        getScopeAccessorLiteral(binding),
      )) ||
    createScopeReadExpression(binding, section)
  );
}

// Only a child's `<return>` sets a tag variable after its body may render.
function isChildReturnVar(binding: Binding) {
  return !!getAliasRoot(binding).returnedBy;
}

// What an HTML read stands for before its properties: the expression its binding
// is declared as. HTML runs the author's code in order, so a read rooted at a
// name declared in scope reads as written.
function getHTMLReadBase(
  node: t.Identifier | t.MemberExpression | t.OptionalMemberExpression,
  { binding, hoistSection }: ResolvedRead,
) {
  if (hoistSection === true) {
    // As for a hoist below, a getter only client code reads has a stand-in.
    return binding.getters!.get(binding.section)
      ? sectionUtil.has(binding.hoists, binding.section) &&
          getBindingGetterIdentifier(binding, binding.section)
      : importRuntime("_el_read_error");
  }

  if (hoistSection) {
    // Only client code reads this one as a value, so the server has no getter
    // for it; the stand-in throws when called, as the getter does.
    return binding.aliasOf
      ? callRuntime("_hoist_read_error")
      : binding.getters!.get(hoistSection)
        ? getBindingGetterIdentifier(binding, hoistSection)
        : importRuntime("_hoist_read_error");
  }

  if (binding.type === BindingType.dom) return;

  let root: t.Node = node;
  while (
    root.type === "MemberExpression" ||
    root.type === "OptionalMemberExpression"
  ) {
    root = root.object;
  }
  const rootBinding = root.extra?.binding;
  if (rootBinding?.declared && !rootBinding.pruned) {
    (root as t.Identifier).name = rootBinding.name;
    return;
  }

  return getDeclaredBindingExpression(binding, true);
}

// A read in place runs only where the author's code would, so it keeps up to
// `depth` outer members as written; one continuing a replaced `?.` stays one.
function getChainReplacement(
  node: t.Identifier | t.MemberExpression | t.OptionalMemberExpression,
  parent: t.Node | undefined,
  expr: t.Expression,
  depth: number,
) {
  let replaceMember:
    | t.MemberExpression
    | t.OptionalMemberExpression
    | undefined;
  let cur: t.Node = node;
  while (
    depth-- > 0 &&
    (cur.type === "MemberExpression" ||
      cur.type === "OptionalMemberExpression") &&
    (expr.type === "MemberExpression" ||
      expr.type === "OptionalMemberExpression") &&
    getMemberExpressionPropString(cur) === getMemberExpressionPropString(expr)
  ) {
    replaceMember = cur;
    cur = cur.object;
    expr = expr.object as t.Expression;
  }

  if (!replaceMember) {
    // Replacing the whole read can remove `?.`. Keep the short circuit on
    // the next member or call in the same chain.
    if (
      node.type === "OptionalMemberExpression" &&
      ((parent?.type === "OptionalMemberExpression" &&
        parent.object === node) ||
        (parent?.type === "OptionalCallExpression" && parent.callee === node))
    )
      parent.optional = true;
    return withPreviousLocation(expr, node);
  }
  if (replaceMember.type === "OptionalMemberExpression")
    replaceMember.optional = true;
  replaceMember.object = withPreviousLocation(expr, replaceMember.object);
}

function addMember(expr: t.Expression, prop: string) {
  return toMemberExpression(expr, prop);
}
