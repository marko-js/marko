import { getProgram } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { ReservedId } from "../../common/types";
import { toAccess } from "../../html/serializer";
import * as BindingType from "./constants/binding-type";
import {
  mapToString,
  type Opt,
  type SortedMany,
  type SortedOpt,
  push,
  Sorted,
  reduceWhile,
  some,
} from "./optional";
import { type KnownExprs } from "./reasons";
import {
  type AssignedBindingExtra,
  type Read,
  type ReferencedExtra,
} from "./references";
import { type Section } from "./sections";
import { type Sources } from "./sources";
import { createAnalysisSet } from "./state";

type BindingType = BindingType.Value;
export { BindingType };

export interface Binding {
  /** Its scope accessor id, allocated per section once references finalize. */
  id: number;
  /** Creation order, never renumbered: the order `bindingUtil` sorts by. */
  uid: number;
  name: string;
  /** The name the template declares it by: a native tag's variable, or the
   * identifier it is created for. */
  originalName: string | undefined;
  type: BindingType;
  loc: t.SourceLocation | null;
  section: Section;
  closureSections: SortedOpt<Section>;
  /** The id its closure accessors take, past its section's and ancestors' ids. */
  closureId: number | undefined;
  fillId: string | undefined;
  subscribersId: string | undefined;
  /** The identifier of each emitted assignment to it (set in finalize). */
  assignments: Opt<AssignedBindingExtra>;
  sources: undefined | Sources;
  /** For a `<let>`: its initial value reads no state but `<let>`s created with its
   * scope, at theirs. */
  readsInitialValues: boolean;
  /** For a `<let>` that is its own state source (patch builds): the sources its
   * initial value reads, through those of the state it reads. */
  initialValueSources: undefined | Sources;
  /** The intersection whose work computes it, or the nearest one it derives
   * from. `true` means it waits for a return queued by another section. */
  intersection: Intersection | true | undefined;
  /** The expressions its value is computed from, `false` for none; unset when
   * analysis cannot see them, which makes it its own source. */
  derivedFrom: Opt<t.NodeExtra> | false;
  /** Its reads by expression, complete once `finalizeReferences` runs: pruning
   * hands an expression's reads to the nearest ancestor it also reads. */
  reads: Map<ReferencedExtra, Opt<Read>> | undefined;
  /** Unset while empty, as are `reads`, `getters` and `propertyAliases`. */
  aliases: Set<Binding> | undefined;
  /** The outermost section reading it through a hoist, possibly its own. */
  hoistTo: Section | undefined;
  getters: Map<Section, BindingGetter> | undefined;
  property: string | undefined;
  propertyAliases: Map<string, Binding> | undefined;
  excludeProperties: SortedOpt<string>;
  /** Its properties code assigns in place (`obj.x = 1`), all of them for a
   * computed one. */
  assignedProperties: SortedOpt<string> | true;
  /** The binding it names part or all of, always a canonical one. */
  aliasOf: Binding | undefined;
  /** The binding whose slot holds its value: the one a direct alias aliases,
   * else itself; fixed once made. */
  canonical: Binding;
  /** The value these `<for>` params iterate, by `of` or `in`. */
  iterates: { expr: t.NodeExtra; type: "of" | "in" } | undefined;
  /** For an array rest, the source index it starts at: `rest[0]` of
   * `[a, ...rest]` is the source's `[1]`. */
  restOffset: number | undefined;
  /** For a tag variable a `<return>` writes, the call's scope binding, the
   * expressions it passes, and for a known tag its body. */
  returnedBy:
    | {
        scope: Binding;
        section: Section | undefined;
        exprs: KnownExprs | undefined;
        id: string | undefined;
      }
    | undefined;
  /** For the node a control flow tag renders at, the bodies it renders there:
   * an `<if>` chain's in order, a loop's, an `<await>`'s, a `<try>`'s. */
  branchBodies: Opt<Section>;
  /** Scope ids it holds right after its own, up to its highest `ReservedId`:
   * a controllable `<let>`'s change handler, or a tag's scope offset. */
  reserveSize: number;
  scopeAccessor: string | undefined;
  /** A name declared for this value, or all of it but its `excludeProperties`
   * (a rest element), even once pruned. */
  declaredAlias: Binding | undefined;
  /** The attribute tag `<for>` param a local closure holds in its section. */
  localOf: Binding | undefined;
  /** An attribute tag `<for>` param's local closure in each content the loop
   * creates that reads it. */
  localClosures: Map<Section, Binding> | undefined;
  /** Declared by its own name in its own section; an alias only in a pattern
   * holding a rest. */
  declared: boolean;
  nullable: boolean;
  /** Settled only once `finalizeReferences` runs at program analyze exit. */
  pruned: boolean | undefined;
  /** In a template's or `<define>`'s params tree, which known call sites set
   * directly. */
  exposed: boolean;
  /** Owns a scope slot read on invocation, through it or a direct alias, so
   * its signal stores it. */
  hasLazyReads: boolean;
  /** For a `<define>` body's param, what the body's calls pass for it, once
   * their sources settle. */
  callSiteSources: Sources | undefined;
}

/** One getter per section. A local read and a hoisted read can share it. */
export interface BindingGetter {
  hoisted: boolean;
  /** Only a getter read as a value on the server needs a resume id. */
  id: string | undefined;
}

/** A param of a template or of a tag body, which its caller supplies. */
export interface ParamBinding extends Binding {
  type: typeof BindingType.param;
}

export type ReferencedBindings = SortedOpt<Binding>;

export type Intersection = SortedMany<Binding>;

/** Every member computed from one local source in the same pass, or the
 * intersection's own render id and the tag whose scope offset it renders after. */
export type IntersectionMeta =
  | { source: Binding; id?: undefined; returnedBy?: undefined }
  | { source: undefined; id: number; returnedBy: Binding | undefined };

// Pruning deletes from it only once every binding is made, so until then its
// size is the next one's id.
export const allBindings = createAnalysisSet<Binding>();

export function createBinding(
  name: string,
  type: Binding["type"],
  refSection: Section,
  aliased?: Binding["aliasOf"],
  property?: string,
  excludeProperties?: SortedOpt<string>,
  loc: t.SourceLocation | null = null,
  refDeclared = false,
  restOffset?: number,
  originalName?: string,
): Binding {
  const section = aliased ? aliased.section : refSection;
  const sameSection = refSection === section;
  const declared = sameSection && refDeclared;
  const propBinding = property
    ? aliased!.propertyAliases?.get(property)
    : undefined;
  if (propBinding?.declared && originalName && !propBinding.originalName) {
    // A change handler analysis declared beside an assigned property, before
    // the template named it, takes the template's name.
    propBinding.name = name;
    propBinding.originalName = originalName;
    propBinding.loc = loc;
    propBinding.declared = declared;
    return propBinding;
  }

  const id = allBindings.size;
  const binding: Binding = {
    id,
    uid: id,
    name,
    originalName,
    type,
    loc,
    section,
    property,
    declared,
    closureSections: undefined,
    closureId: undefined,
    fillId: undefined,
    subscribersId: undefined,
    assignments: undefined,
    excludeProperties,
    assignedProperties: undefined,
    sources: undefined,
    readsInitialValues: false,
    initialValueSources: undefined,
    intersection: undefined,
    derivedFrom: undefined,
    reads: undefined,
    aliases: undefined,
    hoistTo: undefined,
    getters: undefined,
    propertyAliases: undefined,
    aliasOf: aliased,
    canonical: undefined!,
    iterates: undefined,
    declaredAlias: undefined,
    localOf: undefined,
    localClosures: undefined,
    restOffset,
    returnedBy: undefined,
    branchBodies: undefined,
    reserveSize: 0,
    scopeAccessor: undefined,
    nullable:
      !sameSection ||
      (excludeProperties === undefined && restOffset === undefined),
    pruned: undefined,
    exposed: false,
    hasLazyReads: false,
    callSiteSources: undefined,
  };

  if (property) {
    if (propBinding) {
      binding.property = undefined;
      binding.aliasOf = propBinding;
      (propBinding.aliases ??= new Set()).add(binding);
    } else {
      // TODO: check if default is used, if so an intermediate binding is needed
      (aliased!.propertyAliases ??= new Map()).set(property, binding);
    }
  } else if (aliased) {
    (aliased.aliases ??= new Set()).add(binding);
    if (declared) aliased.declaredAlias ??= binding;
  }
  // An alias only ever names a canonical binding, so one hop reaches it.
  binding.canonical = isDirectAlias(binding) ? binding.aliasOf : binding;

  allBindings.add(binding);
  return binding;
}

// Holds the scope id at `offset` past its own for what the runtime keeps there.
export function reserveId(binding: Binding, offset: ReservedId) {
  binding.reserveSize = Math.max(binding.reserveSize, offset);
}

// A property of a direct alias is the root's property: one binding, one
// read, however many local names the value passes through.
export function ensurePropertyAlias(binding: Binding, property: string) {
  const { canonical } = binding;
  return (
    canonical.propertyAliases?.get(property) ||
    createBinding(
      canonical.name + toIdentifierAccess(property),
      canonical.type,
      canonical.section,
      canonical,
      property,
    )
  );
}

// An assignment changes the object in place, which no alias of the property sees.
export function addAssignedProperty(
  binding: Binding,
  property: string | undefined,
) {
  if (binding.assignedProperties !== true) {
    binding.assignedProperties =
      property === undefined ||
      propertiesUtil.add(binding.assignedProperties, property);
  }
}

// The outermost object an alias reads a property of that code assigns in place.
export function getAssignedObject(binding: Binding) {
  let object: Binding | undefined;
  // A rest is a copy, so nothing above it is what it reads.
  for (
    let alias = binding;
    alias.aliasOf && !isRest(alias);
    alias = alias.aliasOf
  ) {
    if (alias.property !== undefined) {
      if (
        alias.aliasOf.assignedProperties === true ||
        propertiesUtil.has(alias.aliasOf.assignedProperties, alias.property)
      ) {
        object = alias.aliasOf;
      }
    }
  }
  return object;
}

// The alias a property path reaches from a binding, if every hop exists.
export function getPropertyAlias(binding: Binding, properties: Opt<string>) {
  return reduceWhile(properties, getExistingPropertyAlias, binding);
}

function getExistingPropertyAlias(binding: Binding, property: string) {
  return binding.canonical.propertyAliases?.get(property);
}

// The alias a property path leads to, or the deepest one along it that exists.
export function getDeepestPropertyAlias(
  binding: Binding,
  properties: Opt<string>,
): Binding {
  let alias = binding;
  if (Array.isArray(properties)) {
    for (const property of properties) {
      const next = alias.propertyAliases?.get(property);
      if (!next) break;
      alias = next;
    }
  } else if (properties !== undefined) {
    alias = alias.propertyAliases?.get(properties) ?? alias;
  }
  return alias;
}

export function compareReferences(
  a: ReferencedBindings,
  b: ReferencedBindings,
) {
  return a === b
    ? 0
    : a
      ? b
        ? Array.isArray(a)
          ? Array.isArray(b)
            ? compareIntersections(a, b)
            : -1
          : Array.isArray(b)
            ? 1
            : bindingUtil.compare(a, b)
        : 1
      : b
        ? -1
        : 0;
}

/**
 * reference group priority is sorted by number of references,
 * then if needed by reference order.
 */
export function compareIntersections(a: Intersection, b: Intersection) {
  const len = a.length;
  const lenDelta = len - b.length;
  if (lenDelta !== 0) {
    return lenDelta;
  }

  for (let i = 0; i < len; i++) {
    const compareResult = bindingUtil.compare(a[i], b[i]);
    if (compareResult !== 0) {
      return compareResult;
    }
  }

  return 0;
}

export function getAliasRoot(binding: Binding) {
  let root = binding;
  while (root.aliasOf) root = root.aliasOf;
  return root;
}

export const bindingUtil = new Sorted(function compareBindings(
  a: Binding,
  b: Binding,
) {
  // One template's bindings in creation order, dom first as the walk numbers
  // them first; ids follow it, so sets sorted before and after allocation agree.
  return a === b
    ? 0
    : a.section.id - b.section.id ||
        +(b.type === BindingType.dom) - +(a.type === BindingType.dom) ||
        a.uid - b.uid;
});

export const propertiesUtil = new Sorted(function compareProperties(
  a: string,
  b: string,
) {
  return a < b ? -1 : a > b ? 1 : 0;
});

// Whether the binding, or any alias or property alias of it (transitively),
// passes `test`.
export function someAlias(
  binding: Binding,
  test: (binding: Binding) => boolean,
): boolean {
  if (test(binding)) return true;
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      if (someAlias(alias, test)) return true;
    }
  }
  if (binding.propertyAliases) {
    for (const alias of binding.propertyAliases.values()) {
      if (someAlias(alias, test)) return true;
    }
  }
  return false;
}

// Whether the binding, or any alias of it (transitively), passes `test`: the
// value itself, read through any name, and none of its parts.
export function someValueAlias(
  binding: Binding,
  test: (binding: Binding) => boolean,
): boolean {
  if (test(binding)) return true;
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      if (someValueAlias(alias, test)) return true;
    }
  }
  return false;
}

// Whether the binding, or a direct alias of it, passes `test`: one hop, as an
// alias only names a canonical binding.
export function someDirectAlias(
  binding: Binding,
  test: (binding: Binding) => boolean,
): boolean;
export function someDirectAlias<C>(
  binding: Binding,
  test: (binding: Binding, context: C) => boolean,
  context: C,
): boolean;
export function someDirectAlias<C>(
  binding: Binding,
  test: (binding: Binding, context: C | undefined) => boolean,
  context?: C,
): boolean {
  if (test(binding, context)) return true;
  if (binding.aliases) {
    for (const alias of binding.aliases) {
      if (isDirectAlias(alias) && test(alias, context)) return true;
    }
  }
  return false;
}

// Whether the binding or a property alias of it, at any depth, passes `test`.
export function somePart(
  binding: Binding,
  test: (part: Binding) => boolean,
): boolean {
  if (test(binding)) return true;
  if (binding.propertyAliases) {
    for (const part of binding.propertyAliases.values()) {
      if (somePart(part, test)) return true;
    }
  }
  return false;
}

// Whether a read of the binding passes `test`.
export function someBindingRead(
  binding: Binding,
  test: (read: ReferencedExtra, binding: Binding) => unknown,
) {
  if (binding.reads) {
    for (const read of binding.reads.keys()) {
      if (test(read, binding)) return true;
    }
  }
  return false;
}

// Whether one of the binding's recorded reads (an identifier reading it) passes `test`.
export function someReadOf(binding: Binding, test: (read: Read) => boolean) {
  if (binding.reads) {
    for (const reads of binding.reads.values()) {
      if (some(reads, test)) return true;
    }
  }
  return false;
}

// A value a read of the binding derives passes `test`.
export function someDerivedRead(
  binding: Binding,
  test: (derived: Binding, expr: ReferencedExtra) => boolean,
) {
  if (binding.reads) {
    for (const expr of binding.reads.keys()) {
      if (some(expr.derives, test, expr)) return true;
    }
  }
  return false;
}

// Whether a read of the binding in `section` passes `test`.
export function someReadIn(
  binding: Binding,
  section: Section,
  test: (read: ReferencedExtra, binding: Binding) => boolean,
) {
  if (binding.reads) {
    for (const read of binding.reads.keys()) {
      if (read.section === section && test(read, binding)) return true;
    }
  }
  return false;
}

// Whether the binding, or a value it aliases (transitively), passes `test`.
export function someUpToAliasRoot(
  binding: Binding | undefined,
  test: (binding: Binding) => boolean,
): boolean;
export function someUpToAliasRoot<A>(
  binding: Binding | undefined,
  test: (binding: Binding, arg: A) => boolean,
  arg: A,
): boolean;
export function someUpToAliasRoot<A>(
  binding: Binding | undefined,
  test: (binding: Binding, arg: A | undefined) => boolean,
  arg?: A,
): boolean {
  for (let cur: Binding | undefined = binding; cur; cur = cur.aliasOf) {
    if (test(cur, arg)) return true;
  }
  return false;
}

// The name a pattern declares for a value no other name reaches, whether its own
// or one of what holds it.
export function getDeclaredAlias(binding: Binding) {
  return (
    binding.declaredAlias &&
    !someUpToAliasRoot(binding, isNamed) &&
    binding.declaredAlias
  );
}

function isNamed({ declared, aliasOf, property }: Binding) {
  const holder = aliasOf?.declaredAlias;
  return (
    declared ||
    (!!holder && !propertiesUtil.has(holder.excludeProperties, property!))
  );
}

// A binding naming part or all of another.
export type Alias = Binding & { aliasOf: Binding };

// Aliases the whole of another value: no property, no rest exclusions.
export function isDirectAlias(binding: Binding): binding is Alias {
  return (
    binding.aliasOf !== undefined &&
    binding.property === undefined &&
    !isRest(binding)
  );
}

// A rest element: a new object or array of what its pattern leaves. An array's
// always has a `restOffset`, 0 when it takes the whole value.
export function isRest(binding: Binding): binding is Alias {
  return (
    binding.aliasOf !== undefined &&
    (binding.excludeProperties !== undefined ||
      binding.restOffset !== undefined)
  );
}

// A key its pattern picks, or one's change handler, which assignments may leave
// out once settled; nothing assigns an attribute tag `<for>`'s loop params.
export function mayLeaveOut({ excludeProperties, type }: Binding, key: string) {
  return (
    propertiesUtil.has(excludeProperties, key) ||
    (type !== BindingType.local &&
      key.endsWith("Change") &&
      propertiesUtil.has(excludeProperties, key.slice(0, -"Change".length)))
  );
}

// The binding a debug name starts at, and the access from it to `binding`: a
// template param's from the params, another's from a located or declared name.
export function getDebugAccess(
  binding: Binding,
  toParam: boolean,
  formatProperty: (property: string) => string,
) {
  let root = binding;
  let access = "";
  while (
    root.aliasOf &&
    (toParam
      ? root.aliasOf !== root.section.params
      : !(root.loc || root.declared)) &&
    !isRest(root)
  ) {
    if (root.property !== undefined) {
      access = formatProperty(root.property) + access;
    }
    root = root.aliasOf;
  }

  return {
    root,
    access,
  };
}

// A template's params live in its program section, and its callers may be
// other modules.
export function isTemplateParam(binding: Binding) {
  return binding.type === BindingType.param && !binding.section.parent;
}

// A param by type (a template's or `<define>`'s), or the section's params and their
// aliases, a loop item's (typed `derived`) included.
export function isSectionParam(binding: Binding) {
  if (binding.type === BindingType.param) return true;
  const root = getAliasRoot(binding);
  return root === root.section.params;
}

export function getDebugNames(bindings: ReferencedBindings) {
  return mapToString(bindings, ", ", toDebugName);
}

export function getDebugNamesAsIdentifier(bindings: ReferencedBindings) {
  return mapToString(bindings, "__OR__", toDebugIdentifier);
}

function toDebugName(binding: Binding) {
  const { root, access } = getDebugAccess(
    binding,
    isTemplateParam(binding),
    toAccess,
  );
  return root.name + access;
}

function toDebugIdentifier(binding: Binding) {
  const { root, access } = getDebugAccess(
    binding,
    isTemplateParam(binding),
    toIdentifierAccess,
  );
  return root.name + access;
}

// `_` and the property, each character an identifier cannot hold made `_`.
function toIdentifierAccess(property: string) {
  return `_${property.replace(/[^a-z0-9_$]/gi, "_")}`;
}

// A binding the receiving template can never observe: every read is in an
// `invokeOnly` expression and nothing else (assignment, hoist, getter, access) sees it.
export function isInvokeOnlyBinding(binding: Binding): boolean {
  return !someAlias(binding, isReadBeyondInvoking);
}

function isReadBeyondInvoking(binding: Binding) {
  if (
    binding.assignments ||
    binding.getters ||
    binding.propertyAliases ||
    isRest(binding)
  ) {
    return true;
  }
  return someReadOf(binding, isReadOutsideInvokeOnly);
}

function isReadOutsideInvokeOnly(read: Read) {
  return !read.extra.exprRoot.invokeOnly;
}

// Declared by the template this compiles, not one it calls.
export function isOwnBinding(binding: Binding) {
  return binding.section.program === getProgram().node.extra.section;
}

export function hasNonConstantPropertyAlias(binding: Binding) {
  if (binding.propertyAliases) {
    for (const alias of binding.propertyAliases.values()) {
      if (alias.type !== BindingType.constant) {
        return true;
      }
    }
  }
  return false;
}

// The properties from `ancestor` down to `binding`, one of its aliases.
export function getPropertyPath(
  binding: Binding,
  ancestor: Binding,
): Opt<string> {
  if (binding === ancestor) return;
  const path = getPropertyPath(binding.aliasOf!, ancestor);
  return binding.property === undefined ? path : push(path, binding.property);
}

export function isIndexProperty(property: string) {
  return /^\d+$/.test(property);
}
