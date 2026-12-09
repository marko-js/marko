import { types as t } from "@marko/compiler";

import {
  type Alias,
  type Binding,
  getDeclaredAlias,
  isRest,
  propertiesUtil,
} from "./bindings";
import {
  forEachIdentifier,
  forEachIdentifierPath,
} from "./for-each-identifier";
import { generateUidIdentifier } from "./generate-uid";
import {
  getDeclaredBindingExpression,
  getRestKeyName,
  isRestReadByKey,
} from "./get-declared-binding-expression";
import { isOptimize, isPatch } from "./marko-config";
import { some, type SortedOpt, toArray } from "./optional";
import { pushDeclarationWrites } from "./patch/writers";
import { insertStatementBefore } from "./replace-with-statements";
import { importRuntime } from "./runtime";
import { getSection, type Section } from "./sections";
import {
  getLiteralName,
  toMemberExpression,
  toPropertyName,
} from "./to-property-name";
import { getWriteReason, isEverWritten } from "./write-guard";

export default function translateVar(
  tag: t.NodePath<t.MarkoTag>,
  initialValue: t.Expression,
  kind: "let" | "const" = "const",
  statements?: t.Statement[],
) {
  const {
    node: { var: tagVar },
  } = tag;

  if (!tagVar) {
    return;
  }

  const varBinding = tagVar.extra?.binding;
  if (!varBinding || varBinding.aliasOf) {
    // A var of another binding declares only the patterns holding a rest; a
    // rest or name its own section declares is declared there alone.
    const section = getSection(tag);
    let sectionDeclares = false;
    forEachIdentifier(tagVar, (id) => {
      const binding = id.extra!.binding!;
      if (binding.pruned) return;
      if (binding.declared) {
        if (binding.section === section) {
          sectionDeclares = true;
        } else {
          translateAliasInSection(tag, id, binding, kind);
        }
      } else if (isRest(binding)) {
        translateRest(tag, id, binding, kind);
      }
    });
    if (!sectionDeclares) return;
    removeUndeclared(tagVar, section);
    initialValue = getDeclaredBindingExpression(
      initialValue.extra!.binding!,
      false,
    );
  }

  addImplicitPatternKeys(tag.get("var"));

  if (statements) {
    statements.push(
      t.variableDeclaration(kind, [t.variableDeclarator(tagVar, initialValue)]),
    );
    if (isPatch()) pushPatchWrites(statements, tagVar, varBinding);
  } else {
    insertDeclaration(tag, kind, tagVar, initialValue, varBinding);
  }
}

// The keys a pattern takes beyond those written: an assigned name's handler, one
// its rest leaves out, and those read through a rest the server does not build.
export function addImplicitPatternKeys(pattern: t.NodePath<any>) {
  forEachIdentifierPath(pattern, (id) => {
    const binding = id.node.extra?.binding;
    if (
      binding?.aliasOf &&
      binding.assignments &&
      binding.property !== undefined
    ) {
      const changeName = binding.property + "Change";
      // An assignment always records its change handler as a property alias.
      const changeBinding = binding.aliasOf.propertyAliases!.get(changeName)!;
      if (!changeBinding.originalName) {
        getDestructurePattern(id)!.unshiftContainer(
          "properties",
          t.objectProperty(
            toPropertyName(changeName),
            t.identifier(changeBinding.name),
          ),
        );
      }
    } else if (binding && isRest(binding) && isRestReadByKey(binding)) {
      // No copy is built for it: its pattern takes each key read through it.
      const pattern = getDestructurePattern(id)!;
      const value = binding.aliasOf;
      id.parentPath.remove();
      if (getDeclaredAlias(value) === binding && value.propertyAliases) {
        for (const [key, alias] of value.propertyAliases) {
          if (!propertiesUtil.has(binding.excludeProperties, key)) {
            pattern.pushContainer(
              "properties",
              t.objectProperty(
                toPropertyName(key),
                t.identifier(getRestKeyName(alias)),
              ),
            );
          }
        }
      }
    } else if (
      binding &&
      isRest(binding) &&
      some(
        binding.excludeProperties,
        isLeftOutHandler,
        binding.excludeProperties,
      )
    ) {
      // Its rest also leaves out the change handler of an assigned key it names.
      const pattern = getDestructurePattern(id)!;
      const keys = new Set<string>();
      for (const { node } of pattern.get("properties")) {
        if (node.type === "ObjectProperty") keys.add(getLiteralName(node.key)!);
      }
      for (const key of keys) {
        const changeName = key + "Change";
        if (
          !keys.has(changeName) &&
          propertiesUtil.has(binding.excludeProperties, changeName)
        ) {
          pattern.unshiftContainer(
            "properties",
            toExcludedProperty(changeName),
          );
        }
      }
    }
  });
}

function insertDeclaration(
  target: t.NodePath,
  kind: "let" | "const",
  id: t.LVal,
  init: t.Expression,
  binding?: Binding,
) {
  insertStatementBefore(
    target,
    t.variableDeclaration(kind, [t.variableDeclarator(id, init)]),
  );
  if (isPatch()) {
    const writes: t.Statement[] = [];
    pushPatchWrites(writes, id, binding);
    for (const write of writes) insertStatementBefore(target, write);
  }
}

// The patch writes a declaration's values make once they exist.
function pushPatchWrites(
  statements: t.Statement[],
  id: t.LVal,
  binding: Binding | undefined,
) {
  if (binding) pushDeclarationWrites(statements, binding);
  forEachIdentifier(id, (name) => {
    if (name.extra?.binding && name.extra.binding !== binding) {
      pushDeclarationWrites(statements, name.extra.binding);
    }
  });
}

export function isTagVarAssigned(tag: t.NodePath<t.MarkoTag>) {
  return !!(
    tag.node.var!.type === "Identifier" &&
    tag.scope.getBinding(tag.node.var.name)?.constantViolations.length
  );
}

// An assignment to a tag variable, which the child's `<return>` receives.
export function buildVarChange(
  target: t.Expression,
  value: t.Expression,
  varBinding: Binding,
) {
  const changeArgs = [target, value];
  if (!isOptimize()) {
    changeArgs.push(t.stringLiteral(varBinding.name));
  }
  return t.callExpression(importRuntime("_var_change"), changeArgs);
}

// Removes the parts read through what they alias, keeping what is declared
// here.
function removeUndeclared(pattern: t.LVal, section: Section): boolean {
  switch (pattern.type) {
    case "Identifier": {
      const binding = pattern.extra!.binding!;
      return binding.declared && binding.section === section;
    }
    case "ObjectPattern":
      pattern.properties = pattern.properties.filter((prop) =>
        removeUndeclared(
          (prop.type === "RestElement" ? prop.argument : prop.value) as t.LVal,
          section,
        ),
      );
      return pattern.properties.length > 0;
    case "ArrayPattern": {
      let kept = 0;
      pattern.elements = pattern.elements.map((element, i) => {
        if (
          element &&
          removeUndeclared(
            (element.type === "RestElement"
              ? element.argument
              : element) as t.LVal,
            section,
          )
        ) {
          kept = i + 1;
          return element;
        }
        return null;
      });
      pattern.elements.length = kept;
      return kept > 0;
    }
  }
  return false;
}

// Read where what it reads from is hidden, so its own section declares it by
// name, whether or not this tag renders.
function translateAliasInSection(
  tag: t.NodePath<t.MarkoTag>,
  id: t.Identifier,
  alias: Binding,
  kind: "let" | "const",
) {
  const aliased = alias.aliasOf!;
  const value = getDeclaredBindingExpression(aliased);
  insertDeclaration(
    getSectionTarget(tag, alias.section),
    kind,
    id,
    alias.property === undefined
      ? value
      : toMemberExpression(value, alias.property, aliased.nullable),
  );
}

function translateRest(
  tag: t.NodePath<t.MarkoTag>,
  id: t.Identifier,
  rest: Alias,
  kind: "let" | "const",
) {
  const source = rest.aliasOf;
  // A destructured value is only in scope through the names its pattern
  // declares, so a rest of it narrows the rest or copy declared there.
  const from = getDeclaredAlias(source) || source;
  let target: t.NodePath = tag;
  let inPlace = true;
  if (rest.section !== getSection(tag) && isWrittenThrough(rest)) {
    // Its own section serializes it, or a key read from it, so declares it
    // whether or not this tag renders.
    target = getSectionTarget(tag, rest.section);
    inPlace = false;
  }
  const value = getDeclaredBindingExpression(from, inPlace);
  insertDeclaration(
    target,
    kind,
    getRestPattern(rest, id, from, false),
    inPlace ? value : withRestFallback(rest, from, value),
  );
}

function isWrittenThrough(binding: Binding): boolean {
  if (isEverWritten(binding.section, getWriteReason(binding))) return true;
  if (binding.propertyAliases) {
    for (const alias of binding.propertyAliases.values()) {
      if (isWrittenThrough(alias)) return true;
    }
  }
  return false;
}

// The pattern taking `rest` out of `from`'s value. One alone in a function
// that returns the rest can name each key it excludes after that key.
export function getRestPattern(
  rest: Binding,
  id: t.Identifier,
  from: Binding,
  shorthand: boolean,
) {
  const restElement = t.restElement(id);
  if (rest.restOffset !== undefined) {
    return t.arrayPattern([
      ...new Array(rest.restOffset - (from.restOffset || 0)).fill(null),
      restElement,
    ]);
  }
  return t.objectPattern([
    ...toArray(
      rest.excludeProperties,
      shorthand
        ? (name) =>
            name === id.name
              ? toExcludedProperty(name)
              : toShorthandExcludedProperty(name)
        : toExcludedProperty,
    ),
    restElement,
  ]);
}

// A rest taken whether or not the author's destructure would run.
export function withRestFallback(
  rest: Binding,
  from: Binding,
  value: t.Expression,
) {
  return from.nullable
    ? t.logicalExpression(
        "||",
        value,
        rest.restOffset !== undefined
          ? t.arrayExpression([])
          : t.objectExpression([]),
      )
    : value;
}

// Before the tag holding this one in `section`, where a declaration of that
// section goes; attribute tags and their control flow place no statements.
function getSectionTarget(tag: t.NodePath<t.MarkoTag>, section: Section) {
  let target: t.NodePath = tag;
  let cur = tag.parentPath;
  while (
    cur.node.extra?.section !== section ||
    cur.listKey === "attributeTags"
  ) {
    target = cur;
    cur = cur.parentPath!;
  }
  return cur.parentPath ? cur : target;
}

function toExcludedProperty(name: string) {
  return t.objectProperty(toPropertyName(name), generateUidIdentifier(name));
}

function toShorthandExcludedProperty(name: string) {
  if (!t.isValidIdentifier(name)) return toExcludedProperty(name);
  const id = t.identifier(name);
  return t.objectProperty(id, id, false, true);
}

// A change handler a rest leaves out beside its key, as an assignment makes it.
function isLeftOutHandler(key: string, excludeProperties: SortedOpt<string>) {
  return (
    key.endsWith("Change") &&
    propertiesUtil.has(excludeProperties, key.slice(0, -"Change".length))
  );
}

function getDestructurePattern(id: t.NodePath<t.Identifier>) {
  let cur: t.NodePath | null = id;

  while (cur) {
    if (cur.node.type === "ObjectPattern") {
      return cur as t.NodePath<t.ObjectPattern>;
    }
    cur = cur.parentPath;
  }
}
