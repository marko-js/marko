import { types as t } from "@marko/compiler";

import {
  type Alias,
  type Binding,
  BindingType,
  getDeclaredAlias,
  isRest,
  propertiesUtil,
  someAlias,
} from "./bindings";
import { createOutputMemo } from "./cyclic-memo";
import { generateUid } from "./generate-uid";
import { toMemberExpression } from "./to-property-name";

// An object rest its pattern declares that nothing reads but through keys it
// keeps, and nothing else names a part of: the server takes those keys instead.
export const isRestReadByKey = createOutputMemo((rest: Alias) => {
  if (
    rest.restOffset !== undefined ||
    rest.type === BindingType.local ||
    rest.aliasOf.aliases
  ) {
    return false;
  }
  if (rest.aliasOf.propertyAliases) {
    for (const [key, alias] of rest.aliasOf.propertyAliases) {
      if (
        !propertiesUtil.has(rest.excludeProperties, key) &&
        someAlias(alias, isDeclared)
      ) {
        return false;
      }
    }
  }
  return true;
}, false);

// The server's name for a key such a rest takes, which no author's name hides.
export const getRestKeyName = createOutputMemo(
  (key: Binding) => generateUid(key.name),
  "",
);

// A read in place keeps the author's access; one written elsewhere reads each
// property of a value that may be nullish with `?.`.
export function getDeclaredBindingExpression(
  binding: Binding,
  inPlace = false,
): t.Identifier | t.MemberExpression | t.OptionalMemberExpression {
  const canonicalBinding = binding.canonical;
  // Content the loop creates is written within it, where the local is in scope.
  if (canonicalBinding.localOf) {
    return getDeclaredBindingExpression(canonicalBinding.localOf, inPlace);
  }
  const { aliasOf: aliased, property } = canonicalBinding;
  if (binding.declared) {
    return t.identifier(binding.name);
  }

  if (canonicalBinding.declared || isRest(canonicalBinding)) {
    return t.identifier(canonicalBinding.name);
  }

  // A destructured value no declared name reaches is only in scope through
  // the names its pattern declares; a named one may be read before those.
  const declaredAlias = getDeclaredAlias(canonicalBinding);
  if (declaredAlias && !isRest(declaredAlias)) {
    return t.identifier(declaredAlias.name);
  }

  if (!aliased) {
    return t.identifier(canonicalBinding.name);
  }

  if (property !== undefined) {
    const alias = getDeclaredAlias(aliased);
    if (alias && !propertiesUtil.has(alias.excludeProperties, property)) {
      if (isRest(alias) && isRestReadByKey(alias)) {
        return t.identifier(getRestKeyName(canonicalBinding));
      }
      return toMemberExpression(
        t.identifier(alias.name),
        alias.restOffset ? `${+property - alias.restOffset}` : property,
        !inPlace && alias.nullable,
      );
    }
    return toMemberExpression(
      getDeclaredBindingExpression(aliased, inPlace),
      property,
      !inPlace && aliased.nullable,
    );
  }

  return getDeclaredBindingExpression(aliased, inPlace);
}

function isDeclared(binding: Binding) {
  return binding.declared;
}
