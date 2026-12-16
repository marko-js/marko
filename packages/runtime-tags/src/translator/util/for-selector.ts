import type { types as t } from "@marko/compiler";

import { type Binding, bindingUtil, getPropertyAlias } from "./bindings";
import { KIND_NULLISH } from "./evaluate";
import { forEach } from "./optional";
import { getReferencedBindings } from "./references";
import type { Section } from "./sections";

export function isForSelectorClosure(
  bodySection: Section,
  closure: Binding,
): boolean {
  return !!bodySection.selector?.has(closure.canonical);
}

// These writes leave a fresh template alone when their condition is false.
const conditions = new WeakMap<t.Statement, t.BinaryExpression>();

export function recordConditionalWrite(write: t.Statement, test: t.Expression) {
  if (test.type === "BinaryExpression" && test.operator === "===") {
    conditions.set(write, test);
  }
}

export function canSkipUnselected(
  closure: Binding,
  owner: Section,
  render: t.Statement[],
) {
  // Only a local initializer known to match no key starts with an empty
  // selection and supplies the current key when a new row is set up.
  const source = closure.derivedFrom;
  if (
    closure.section !== owner ||
    !source ||
    Array.isArray(source) ||
    source.initialValueKinds !== KIND_NULLISH
  ) {
    return false;
  }

  for (const statement of render) {
    const test = conditions.get(statement);
    if (!test) return false;
    // onlyComparesKey proves the other operand is the key. The comparison
    // must be the entire condition, not e.g. (selected === id) === false.
    const left = test.left.extra?.read;
    const right = test.right.extra?.read;
    if (left && resolvesTo(left, closure)) continue;
    if (right && resolvesTo(right, closure)) continue;
    return false;
  }
  return true;
}

export function detectForSelector(
  bodySection: Section,
  keyBinding: Binding,
): void {
  if (!keyBinding.reads) return;
  const parentSection = bodySection.parent!;
  let closures: Set<Binding> | undefined;
  for (const expr of keyBinding.reads.keys()) {
    if (expr.section !== bodySection) continue;
    forEach(getReferencedBindings(expr), (closure) => {
      const canonical = closure.canonical;
      if (
        !closures?.has(canonical) &&
        bindingUtil.has(bodySection.referencedClosures, canonical) &&
        // The parent loop's own selector, detected first, reaches only two of
        // its rows.
        !parentSection.selector?.has(canonical) &&
        onlyComparesKey(closure, canonical, bodySection, keyBinding)
      ) {
        (closures ||= new Set()).add(canonical);
        // The parent's scope finds the rows by the value, so it reads one from
        // further up as its own closure.
        if (canonical.section !== parentSection) {
          parentSection.referencedClosures = bindingUtil.add(
            parentSection.referencedClosures,
            canonical,
          );
        }
      }
    });
  }
  if (closures) {
    bodySection.selector = closures;
  }
}

function onlyComparesKey(
  closure: Binding,
  canonical: Binding,
  bodySection: Section,
  keyBinding: Binding,
): boolean {
  let found = false;
  for (let chain: Binding | undefined = closure; chain; chain = chain.aliasOf) {
    if (!chain.reads) continue;
    for (const [expr, reads] of chain.reads) {
      if (expr.section !== bodySection) continue;
      let other = false;
      forEach(reads, (read) => {
        const resolved = read.extra.read;
        if (!resolved) return;
        if (resolvesTo(resolved, canonical)) {
          const keyRead = read.comparedTo?.read;
          if (resolved.hoistSection || !readsKey(keyRead, keyBinding)) {
            other = true;
          } else {
            found = true;
          }
        } else {
          other ||= resolvesThrough(resolved, canonical);
        }
      });
      if (other) return false;
    }
  }
  return found;
}

// Whether the read's binding, past its properties, is `canonical`.
function resolvesTo(
  read: NonNullable<t.NodeExtra["read"]>,
  canonical: Binding,
) {
  const binding = getPropertyAlias(read.binding, read.properties);
  return !!binding && binding.canonical === canonical;
}

// Whether the read reads a property through `canonical`.
function resolvesThrough(
  read: NonNullable<t.NodeExtra["read"]>,
  canonical: Binding,
) {
  let binding: Binding | undefined = read.binding;
  let through = false;
  forEach(read.properties, (prop) => {
    if (binding) {
      through ||= binding.canonical === canonical;
      binding = binding.propertyAliases?.get(prop);
    }
  });
  return through;
}

function readsKey(read: t.NodeExtra["read"], keyBinding: Binding): boolean {
  return !!read && !read.hoistSection && resolvesTo(read, keyBinding);
}
