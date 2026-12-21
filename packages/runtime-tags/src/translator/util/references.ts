import { getProgram, isAttributeTag } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { ReservedId } from "../../common/types";
import {
  addAssignedProperty,
  type Binding,
  BindingType,
  type Intersection,
  type ReferencedBindings,
  bindingUtil,
  createBinding,
  ensurePropertyAlias,
  getAliasRoot,
  isRest,
  isIndexProperty,
  mayLeaveOut,
  isOwnBinding,
  propertiesUtil,
  reserveId,
} from "./bindings";
import { forEachIdentifierPath } from "./for-each-identifier";
import { generateUid } from "./generate-uid";
import { getAttributeTagParent } from "./get-parent-tag";
import {
  getExprRoot,
  getFnParent,
  getFnRoot,
  getMarkoRoot,
  isMarkoRoot,
} from "./get-root";
import { isEventOrChangeHandler } from "./is-event-or-change-handler";
import isInvokedFunction from "./is-invoked-function";
import isStatic from "./is-static";
import { isPatch } from "./marko-config";
import {
  concat,
  forEach,
  type OneMany,
  type Opt,
  type SortedOpt,
  push,
  reduce,
  some,
} from "./optional";
import { addOwnerReason, type KnownExprs, type Reason } from "./reasons";
import {
  getCommonSection,
  ensureSection,
  getSectionForBody,
  type Section,
  setReadsOwner,
} from "./sections";
import { ALWAYS } from "./sources";
import { createAnalysisArray, createAnalysisMap } from "./state";
import { getMemberExpressionPropString } from "./to-property-name";

export interface ReferencedFunctionExtra extends t.FunctionExtra {
  section: Section;
}

export interface Read {
  binding: Binding;
  /** The binding holding it in `reads`: `binding`, or the nearest ancestor its
   * expression also reads once pruning hands the read up. */
  holder: Binding;
  extra: ReadExtra;
  inOwnBody: boolean;
  /** Set where it reads through its binding's getter: the section the getter
   * is hoisted to, or `true` for the binding's own section, not hoisted. */
  hoistSection: Section | true | undefined;
  /** The other side's extra, when an `===` or `!==` compares it with another value. */
  comparedTo: t.NodeExtra | undefined;
  deferred: boolean;
  /** The outermost function holding it; `null` when that escapes into a call, or
   * in a class, either of which may run it more than once. */
  fnRoot: ReferencedFunctionExtra | null | undefined;
}

export interface ResolvedRead {
  binding: Binding;
  properties: Opt<string>;
  inOwnBody: boolean;
  hoistSection: Section | true | undefined;
  /** Set for same-section local reads: the function root that owns the read. */
  localFn?: ReferencedFunctionExtra;
}

// What finalize resolves an expression or function to read, set only then
// and read through the accessors below.
const kReferencedBindings = Symbol("referenced bindings");
const kConstantBindings = Symbol("constant bindings");
const kGlobalReads = Symbol("global reads");
const kReferencedBindingsInFunction = Symbol("referenced bindings in function");
const kNameRead = Symbol("name read");

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    /** An expression reads `$global`, so HTML output declares a const for it. */
    hasGlobalRead?: true;
    /** The template's `$global`: a signal-inert root binding, made on its first read. */
    globalBinding?: Binding;
  }

  export interface NodeExtra {
    /** The dom binding a tag or placeholder is addressed by: its node, marker or
     * text node; an only child control flow tag shares its parent's. */
    nodeBinding?: Binding;
    section?: Section;
    [kReferencedBindings]?: ReferencedBindings;
    [kConstantBindings]?: ReferencedBindings;
    [kGlobalReads]?: ReferencedBindings;
    globalSignal?: GlobalSignal;
    [kNameRead]?: ResolvedRead;
    /** The bindings it derives, in the order it derives them: call sites
     * derive a child template's, so no one template's order sorts them. */
    derives?: Opt<Binding>;
    /** The possible kinds of an initializer the binding keeps without
     * following it, so it derives no sources from that expression. */
    initialValueKinds?: number;
    /** Its value has no side effect to evaluate, so an unread one can go and
     * a read one can move: an expression's from `evaluate`, a tag's from its
     * value attributes. */
    pure?: boolean;
    /** The tag-root `KnownExprs` of the call site that linked this expression
     * to a derives template's binding, for dereferencing its reasons. */
    callSiteExprs?: KnownExprs;
    binding?: Binding;
    assignment?: Binding;
    assignmentTo?: Binding;
    read?: ResolvedRead;
    /** A read called where it is read: its expression takes the call's
     * result, not the value. */
    invoked?: true;
    /** For an expression root that is a dynamic tag's name, not one of its
     * inputs: that tag. */
    tagName?: t.MarkoTagExtra;
    dropped?: true;
    /** The expression this node sits in: dropped or merged as one. */
    exprRoot?: NodeExtra;
    isEffect?: true;
    /** Retained past render (a change handler, a native spread, a dynamic tag's
     * input), so client code may read a value here as it is, a function too. */
    retained?: true;
    /** Consumed where it is written (a handler its tag attaches, an
     * effect's callback, a key function), so it reaches no client as is. */
    consumed?: true;
    /** Any function it holds is only ever invoked, never read as a value, so
     * the reads inside resolve when it runs. */
    invokeOnly?: true;
    /** Its tag holds it as a value's change handler: checks it is set and calls
     * it, never compares it. Unlike `invokeOnly`, its reads stay eager. */
    changeHandler?: true;
    /** The bindings this expression reads only by spreading them as is. */
    spreadFrom?: SortedOpt<Binding>;
    /** A `content` it spreads or sets, or a dynamic tag name, is rendered (as a
     * body, or a `<meta>`'s attribute), so its effect never reads it. */
    rendersContent?: true;
    /** Its value renders into its tag's node (an attribute, a text, a comment's
     * or a style's), which the node's slot lists among its reason expressions. */
    rendersValue?: true;
    merged?: NodeExtra;
  }

  export interface FunctionExtra extends NodeExtra {
    /** Its body uses its scope when invoked, so a registered one is given it;
     * complete once references finalize. */
    referencesScope?: boolean;
    [kReferencedBindingsInFunction]?: ReferencedBindings;
    referencedLocalBindingsInFunction?: SortedOpt<Binding>;
    name?: string;
    registryId?: string;
    /** When client code reads the function itself, which registers it. */
    reason?: Reason;
    // Reserved for a function reachable through an export: importing templates
    // resolve it to register the function without this template registering it.
    exportRegistryId?: string;
  }

  export interface ArrowFunctionExpressionExtra extends FunctionExtra {}
  export interface FunctionDeclarationExtra extends FunctionExtra {}
  export interface FunctionExpressionExtra extends FunctionExtra {}
}

// An attribute tag `<for>` param reaches only the content the loop creates, as a
// param of that content its call site supplies; nested sections close over it.
function ensureLocalClosure(local: Binding, section: Section) {
  while (section.parent !== local.section) section = section.parent!;
  let closure = local.localClosures?.get(section);
  if (!closure) {
    closure = createBinding(
      local.name,
      BindingType.param,
      section,
      undefined,
      undefined,
      undefined,
      local.loc,
    );
    closure.localOf = local;
    (local.localClosures ??= new Map()).set(section, closure);
  }
  return closure;
}

export function trackReturnedVar(
  binding: Binding,
  scope: Binding,
  exprs: KnownExprs | undefined,
  section?: Section,
) {
  const owner = binding.section;
  owner.returnedVars = push(owner.returnedVars, binding);
  reserveId(scope, ReservedId.ScopeOffset);
  binding.returnedBy = { scope, section, exprs, id: undefined };
}

// Whether anything reads or assigns a tag's variable.
export function isTagVarUsed(tag: t.NodePath<t.MarkoTag>) {
  const tagVar = tag.node.var;
  if (tagVar) {
    for (const name in t.getBindingIdentifiers(tagVar)) {
      const binding = tag.scope.getBinding(name);
      if (
        binding?.referencePaths.length ||
        binding?.constantViolations.length
      ) {
        return true;
      }
    }
  }
  return false;
}

export function trackDomVarReferences(
  tag: t.NodePath<t.MarkoTag>,
  binding: Binding,
) {
  // Callers reject a destructured tag variable before reaching this.
  const tagVar = tag.node.var as t.Identifier | undefined;
  if (!tagVar) {
    return;
  }

  const babelBinding = tag.scope.getBinding(tagVar.name)!;
  const section = ensureSection(tag);

  binding.originalName = tagVar.name;

  if (babelBinding.constantViolations.length) {
    for (const ref of babelBinding.constantViolations) {
      throw ref.type === "MarkoTag"
        ? ref
            .get("var")
            .buildCodeFrameError(
              `Duplicate declaration of \`${binding.originalName}\`.`,
            )
        : ref.buildCodeFrameError(
            `\`${binding.originalName}\` is a [tag variable](https://markojs.com/docs/reference/language#tag-variables) on a native element (an element reference) and cannot be assigned to.`,
          );
    }
  }

  for (const ref of babelBinding.referencePaths as t.NodePath<t.Identifier>[]) {
    assertReferencedInRender(ref, tagVar.name);
    const refSection = ensureSection(ref);
    const invoked = isInvokedFunction(ref);
    const hoisted = isReferenceHoisted(babelBinding.path, ref)
      ? getCommonSection(refSection, binding.section)
      : true;

    const hoistSection =
      !invoked || (hoisted !== true && hoisted !== binding.section)
        ? hoisted
        : undefined;
    setReferencesScope(ref);
    addReadToExpression(ref, binding, hoistSection, invoked);

    // Finalize gives a read through a hoisted getter its owner chain.
    if ((!hoistSection || hoistSection === true) && refSection !== section) {
      setReadsOwner(refSection, section);
      addOwnerReason(refSection, section, ALWAYS);
    }
  }
}

export function trackVarReferences(
  tag: t.NodePath<t.MarkoTag>,
  type: BindingType,
  aliased?: Binding["aliasOf"],
) {
  const tagVar = tag.node.var;
  if (tagVar) {
    const section = ensureSection(tag);
    let target = aliased?.canonical;
    if (target) {
      const { excludeProperties, restOffset } = target;
      // An object pattern reads each key of a rest as a member read does.
      if (isRest(target) && tagVar.type !== "ObjectPattern") {
        target = target.aliasOf;
      }
      // An alias is read as what it aliases, so declares only a pattern holding
      // a rest.
      createBindingsAndTrackReferences(
        tagVar,
        target.type,
        tag.scope,
        section,
        target,
        undefined,
        excludeProperties,
        restOffset,
        false,
      );
      return target;
    }

    createBindingsAndTrackReferences(
      tagVar,
      type,
      tag.scope,
      section,
      undefined,
      undefined,
      undefined,
    );
    return tagVar.extra?.binding;
  }
}

export function trackParamsReferences(
  body: t.NodePath<t.MarkoTagBody | t.Program>,
  type: BindingType,
) {
  const params = body.node.params!;
  if (body.node.body.length && params.length) {
    const section = ensureSection(body);
    const paramsBinding = ((body.node.extra ??= {}).binding = createBinding(
      generateUid("params"),
      type,
      section,
      undefined,
      undefined,
      undefined,
      params[0].loc,
    ));
    // Content is always rendered with an array of params.
    paramsBinding.nullable = false;

    const bodySection = getSectionForBody(body);
    if (bodySection) {
      bodySection.params = paramsBinding as typeof bodySection.params;
    }

    for (let i = 0; i < params.length; i++) {
      const param = params[i];
      if (param.type === "RestElement") {
        assertRestNotAssigned(body.scope, param.argument);
        if (i === 0 && param.argument.type === "Identifier") {
          // `|...args|` names the whole params array, so `args` is that binding.
          const { argument } = param;
          paramsBinding.name = argument.name;
          paramsBinding.declared = true;
          (argument.extra ??= {}).binding = paramsBinding;
          trackReferencesForBinding(
            body.scope.getBinding(argument.name)!,
            paramsBinding,
          );
        } else {
          createBindingsAndTrackReferences(
            param.argument,
            type,
            body.scope,
            section,
            paramsBinding,
            undefined,
            addNumericPropertiesUntil(undefined, i),
            i,
          );
        }
      } else if (t.isLVal(param)) {
        createBindingsAndTrackReferences(
          param,
          type,
          body.scope,
          section,
          paramsBinding,
          i + "",
          undefined,
        );
      }
    }

    return paramsBinding;
  }
}

function getMarkoRootAsTag(path: t.NodePath) {
  const tag = path.isMarkoTag() ? path : getMarkoRoot(path)?.parentPath;
  if (tag?.isMarkoTag()) {
    return tag;
  }
}

function isReferenceInOwnBody(bindingPath: t.NodePath, reference: t.NodePath) {
  const tag = getMarkoRootAsTag(bindingPath);
  if (!tag) {
    return false;
  }
  const body = tag.get("body");

  let cur: t.NodePath | null = reference;
  while (cur) {
    if (cur === body) {
      return true;
    }
    cur = cur.parentPath;
  }

  return false;
}

export function isReferenceHoisted(
  bindingPath: t.NodePath,
  reference: t.NodePath,
) {
  const tag = getMarkoRootAsTag(bindingPath);
  if (!tag) {
    return false;
  }
  const body = tag.parentPath;

  let cur: t.NodePath | null = reference;
  while (cur) {
    if (cur.parentPath === body) {
      return +tag.key! > +cur.key!;
    }
    cur = cur.parentPath;
  }

  return true;
}

function trackReferencesForBinding(babelBinding: t.Binding, binding: Binding) {
  const { referencePaths, constantViolations } = babelBinding;

  for (const ref of referencePaths as t.NodePath<t.Identifier>[]) {
    const markoRoot = getMarkoRoot(ref);
    assertReferencedInRender(ref, ref.node.name, markoRoot);
    const refSection = ensureSection(ref);
    // A read may be written by another name for what it reads, which takes a
    // unique one where the template reuses it.
    for (let { scope } = ref; scope.parent; scope = scope.parent) {
      for (const name in scope.bindings) {
        const outer = scope.parent.getBinding(name)?.identifier.extra?.binding;
        if (
          outer?.name === name &&
          getAliasRoot(outer) === getAliasRoot(binding)
        ) {
          outer.name = generateUid(name);
        }
      }
    }
    // A tag's name, arguments and attributes evaluate before it sets its variable,
    // as do its attribute tags' and those of the control flow holding them.
    const inputOf =
      markoRoot?.type === "MarkoAttribute" ||
      markoRoot?.type === "MarkoSpreadAttribute"
        ? markoRoot.parentPath
        : markoRoot;
    const isOwnInput =
      !!inputOf?.isMarkoTag() &&
      (isAttributeTag(inputOf) || inputOf.node.body.attributeTags
        ? getAttributeTagParent(inputOf)
        : inputOf) === babelBinding.path;

    if (isOwnInput && !getFnRoot(ref)) {
      throw ref.buildCodeFrameError(
        `\`${ref.node.name}\` is the [tag variable](https://markojs.com/docs/reference/language#tag-variables) this tag declares, so its own name, arguments and attributes cannot read it.`,
      );
    } else if (isReferenceHoisted(babelBinding.path, ref)) {
      // A hoisted tag variable is its getter wherever it is referenced; calling
      // it while rendering throws at runtime (`_hoist_read_error`).
      setReferencesScope(ref);
      addReadToExpression(
        ref,
        binding,
        getCommonSection(refSection, binding.section),
        isInvokedFunction(ref),
      );
    } else if (
      binding.type !== BindingType.local ||
      refSection !== binding.section
    ) {
      trackReference(ref, binding);
    } else {
      // Same-section local reads stay lexical unless their function root ends
      // up registered, so the read records that root for translate.
      const fnRoot = getFnRoot(ref);
      if (fnRoot) {
        const fnExtra = (fnRoot.node.extra ??= {}) as ReferencedFunctionExtra;
        fnExtra.referencedLocalBindingsInFunction = bindingUtil.add(
          fnExtra.referencedLocalBindingsInFunction,
          binding,
        );
        const refExtra = (ref.node.extra ??= {});
        refExtra.section = refSection;
        refExtra.read = createResolvedRead(binding, undefined);
        refExtra.read.localFn = fnExtra;
      }
    }
  }

  for (const ref of constantViolations) {
    if (ref.type === "MarkoTag") {
      throw ref
        .get("var")
        .buildCodeFrameError(`Duplicate declaration of \`${binding.name}\`.`);
    }

    assertReferencedInRender(ref, binding.name);

    if (isReferenceHoisted(babelBinding.path, ref)) {
      throw ref.buildCodeFrameError(
        `\`${binding.name}\` is declared by a tag below this assignment; a [tag variable](https://markojs.com/docs/reference/language#tag-variables) can only be assigned below its declaration. Move the declaring tag above this code.`,
      );
    }

    if (ref.isUpdateExpression()) {
      trackAssignment(ref.get("argument"), binding);
    } else if (ref.isAssignmentExpression()) {
      trackAssignment(ref.get("left"), binding);

      if (ref.node.operator !== "=") {
        /*
         * https://github.com/babel/babel/issues/11313
         * We need this so we can handle `+=` and friends
         */
        const left = ref.get("left");
        if (left.isIdentifier()) {
          trackReference(left, binding);
        }
      }
    } else if (ref.isForXStatement()) {
      throw ref
        .get("left")
        .buildCodeFrameError(
          `\`${binding.name}\` is a [tag variable](https://markojs.com/docs/reference/language#tag-variables), so a \`for...${ref.isForOfStatement() ? "of" : "in"}\` cannot assign to it. Loop into a local variable and assign \`${binding.name}\` from it instead.`,
        );
    }
  }
}

function trackAssignment(
  assignment: t.NodePath<
    t.AssignmentExpression["left"] | t.UpdateExpression["argument"]
  >,
  binding: Binding,
) {
  const fnParent = getFnParent(assignment);
  // A function invoked where it is written runs as the code around it does.
  let runsAs = fnParent;
  while (runsAs && isInvokedFunction(runsAs)) {
    runsAs = getFnParent(runsAs.parentPath);
  }
  if (!runsAs) {
    throw assignment.buildCodeFrameError(
      `\`${binding.name}\` is a tag ${binding.type === BindingType.param ? "parameter" : "variable"} and can only be assigned within a script or function${fnParent ? ", not one invoked while rendering" : ""}.`,
    );
  }

  // An attribute tag's loop params have no change handler an assignment
  // could write through; the loop re-runs wholesale on input change.
  if (binding.type === BindingType.local) {
    throw assignment.buildCodeFrameError(
      `\`${binding.name}\` is a tag parameter and cannot be assigned to.`,
    );
  }

  // A name for a value another declares (`b` of `{ a: b }` beside `{ a }`) is
  // read as that one, so assigning it assigns that one.
  const assigned = binding.canonical;
  const fnRoot = getFnRoot(runsAs);
  const fnExtra =
    fnRoot && ((fnRoot.node.extra ??= {}) as ReferencedFunctionExtra);
  const section = ensureSection(assignment);
  setReferencesScope(assignment);
  forEachIdentifierPath(assignment, (id) => {
    if (id.node.name === binding.name) {
      const idExtra = (id.node.extra ??= {}) as AssignedBindingExtra;
      idExtra.assignment = assigned;
      idExtra.section = section;
      idExtra.exprRoot = getExprRoot(fnRoot || assignment).node.extra ??= {};
      idExtra.fnRoot = fnExtra;
      assignments.push(idExtra);

      if (fnExtra) {
        fnExtra.section = section;
        fnExtra.exprRoot = idExtra.exprRoot;
      }

      if (assigned.aliasOf && assigned.property !== undefined) {
        // A positional parameter (`<for|item|>`) has no object that could
        // carry a change handler, so the assignment can never write back.
        if (assigned.aliasOf === assigned.section.params) {
          throw assignment.buildCodeFrameError(
            `\`${binding.name}\` is a tag parameter and cannot be assigned to.`,
          );
        }

        const changePropName = assigned.property + "Change";
        const changeBinding =
          assigned.aliasOf.propertyAliases?.get(changePropName) ||
          createBinding(
            generateUid(changePropName),
            assigned.type,
            assigned.section,
            assigned.aliasOf,
            changePropName,
            undefined,
            id.node.loc,
            // Declared beside its property, in the same pattern.
            assigned.declared,
          );
        idExtra.assignmentTo = changeBinding;
        addReadToExpression(id, changeBinding, undefined, false);
      }
    }
  });
}

// A render-scoped name exists only while the template renders.
export function assertReferencedInRender(
  ref: t.NodePath,
  name: string,
  markoRoot = getMarkoRoot(ref),
) {
  if (markoRoot && isStatic(markoRoot)) {
    throw ref.buildCodeFrameError(
      `\`${name}\` exists only while the template renders, so module level code ([\`static\`, \`server\` and \`client\`](https://markojs.com/docs/reference/language#static) and [\`export\`](https://markojs.com/docs/reference/language#export) statements), which runs once as the template loads, cannot reference it. Reference it in the template instead, passing it to module level functions as an argument.`,
    );
  }
}

export function setReferencesScope(path: t.NodePath<any>) {
  const fnRoot = getFnRoot(path);
  if (fnRoot) {
    ((fnRoot.node.extra ??= {}) as t.FunctionExtra).referencesScope = true;
  }
}

// `$global` reads route through the reference graph, so property
// aliases record the keys read.
export function trackGlobalReference(path: t.NodePath<t.Identifier>) {
  trackReference(
    path,
    (getProgram().node.extra.globalBinding ??= createBinding(
      "$global",
      BindingType.global,
      ensureSection(getProgram()),
    )),
  );
}

function createBindingsAndTrackReferences(
  lVal: t.LVal,
  type: BindingType,
  scope: t.Scope,
  section: Section,
  aliased: Binding["aliasOf"] | undefined,
  property: string | undefined,
  excludeProperties: SortedOpt<string>,
  restOffset?: number,
  declared = true,
) {
  switch (lVal.type) {
    case "AssignmentPattern":
      createBindingsAndTrackReferences(
        lVal.left,
        type,
        scope,
        section,
        aliased,
        property,
        excludeProperties,
        restOffset,
        declared,
      );
      break;
    case "Identifier": {
      const binding = ((lVal.extra ??= {}).binding = createBinding(
        lVal.name,
        type,
        section,
        aliased,
        property,
        excludeProperties,
        lVal.loc,
        declared,
        restOffset,
        lVal.name,
      ));
      trackReferencesForBinding(scope.getBinding(lVal.name)!, binding);
      // The section owning its value may declare it, where a name the template
      // uses takes a unique one.
      if (binding.section !== section && scope.parent.hasBinding(lVal.name)) {
        binding.name = generateUid(lVal.name);
      }
      break;
    }
    case "ObjectPattern": {
      const patternBinding = ensurePatternBinding(
        lVal,
        type,
        section,
        aliased,
        property,
        excludeProperties,
      );
      if (patternBinding.restOffset !== undefined) {
        // An array's rest shifts its indices, so its keys are its own.
        excludeProperties = undefined;
      }
      const hasRest = lVal.properties.at(-1)?.type === "RestElement";
      // A rest is a new object no read expresses, so its pattern is declared as
      // written, and the parts beside it are read by the names it declares.
      const declaresPattern = declared || hasRest;
      for (const prop of lVal.properties) {
        if (prop.type === "RestElement") {
          assertRestNotAssigned(scope, prop.argument);
          // A rest of a rest is what neither leaves out of their value.
          createBindingsAndTrackReferences(
            prop.argument,
            type,
            scope,
            section,
            isRest(patternBinding) && patternBinding.restOffset === undefined
              ? patternBinding.aliasOf
              : patternBinding,
            undefined,
            excludeProperties,
            undefined,
            declaresPattern,
          );
        } else {
          const key = getPatternKey(scope, prop);

          if (hasRest) {
            excludeProperties = propertiesUtil.add(excludeProperties, key);
          }

          if (t.isLVal(prop.value)) {
            const sourceKey = getRestSourceKey(patternBinding, key);
            createBindingsAndTrackReferences(
              prop.value,
              type,
              scope,
              section,
              sourceKey === undefined ? patternBinding : patternBinding.aliasOf,
              sourceKey ?? key,
              undefined,
              undefined,
              declaresPattern,
            );
          }
        }
      }
      break;
    }
    case "ArrayPattern": {
      const patternBinding = ensurePatternBinding(
        lVal,
        type,
        section,
        aliased,
        property,
        excludeProperties,
      );
      // A trailing hole (`[a, ,]`) is a null element.
      const declaresPattern =
        declared || lVal.elements.at(-1)?.type === "RestElement";

      // A pattern that is itself a rest argument mirrors the source at
      // shifted indices, so its elements index from the inherited offset.
      let index = (restOffset || 0) - 1;
      for (const element of lVal.elements) {
        index++;
        if (element) {
          if (element.type === "RestElement") {
            assertRestNotAssigned(scope, element.argument);
            excludeProperties =
              index > 0
                ? addNumericPropertiesUntil(excludeProperties, index)
                : undefined;
            createBindingsAndTrackReferences(
              element.argument,
              type,
              scope,
              section,
              patternBinding,
              // A rest element mirrors the shifted tail via `excludeProperties` +
              // `restOffset`; passing its own `property` would collide with a sibling binding.
              undefined,
              excludeProperties,
              index,
              declaresPattern,
            );
          } else if (t.isLVal(element)) {
            if (element.type === "Identifier") {
              // An array has no property to carry a change handler.
              const assignment = getAssignment(scope, element.name);
              if (assignment) {
                throw assignment.buildCodeFrameError(
                  `\`${element.name}\` comes from array destructuring, which has no [change handler](https://markojs.com/docs/reference/language#shorthand-change-handlers-two-way-binding), so it cannot be assigned to. Destructure it from an object instead, where assigning it calls the object's \`${element.name}Change\`.`,
                );
              }
            }
            createBindingsAndTrackReferences(
              element,
              type,
              scope,
              section,
              patternBinding,
              `${index}`,
              undefined,
              undefined,
              declaresPattern,
            );
          }
        }
      }
      break;
    }
  }
}

function isRenderBodyRead(object: Binding, prop: string) {
  const { canonical } = object;
  return (
    prop === "renderBody" &&
    canonical.type === BindingType.param &&
    canonical.aliasOf === canonical.section.params
  );
}

const renderBodyError =
  "`renderBody` is the Marko 5 (class API) name for body content, which the tags API passes as [`content`](https://markojs.com/docs/reference/language#tag-content): read `content` instead.";

function getPatternKey(scope: t.Scope, prop: t.ObjectProperty) {
  if (!prop.computed && prop.key.type === "Identifier") return prop.key.name;
  if (prop.key.type === "StringLiteral") return prop.key.value;
  throw scope.path.hub.buildError(
    prop.key,
    "Only identifier and string literal keys are supported when destructuring.",
  );
}

// What a pattern destructures: the value or property it reads, else a new binding.
function ensurePatternBinding(
  lVal: t.ObjectPattern | t.ArrayPattern,
  type: BindingType,
  section: Section,
  aliased: Binding["aliasOf"] | undefined,
  property: string | undefined,
  excludeProperties: SortedOpt<string>,
) {
  const patternBinding =
    (property ? aliased!.propertyAliases?.get(property) : aliased) ||
    ((lVal.extra ??= {}).binding = createBinding(
      generateUid(property || "pattern"),
      type,
      section,
      aliased,
      property,
      excludeProperties,
      lVal.loc,
    ));
  // Destructuring throws on a nullish value, so in its own section the
  // value a pattern destructures never is one.
  if (patternBinding.section === section) patternBinding.nullable = false;
  return patternBinding;
}

function isAssignment(ref: t.NodePath) {
  return ref.type !== "MarkoTag";
}

function getAssignment(scope: t.Scope, name: string) {
  return scope.getBinding(name)!.constantViolations.find(isAssignment);
}

// A rest has no change handler, even one that is all of its value and so
// read as that value.
function assertRestNotAssigned(scope: t.Scope, rest: t.LVal) {
  if (rest.type === "Identifier") {
    const assignment = getAssignment(scope, rest.name);
    if (assignment) {
      throw assignment.buildCodeFrameError(
        `\`${rest.name}\` is a rest element, which has no [change handler](https://markojs.com/docs/reference/language#shorthand-change-handlers-two-way-binding) to receive a new value, so it cannot be assigned to. Assign the properties of the value it is destructured from instead.`,
      );
    }
  }
}

function trackReference(
  referencePath: t.NodePath<t.Identifier>,
  binding: Binding,
) {
  let root:
    | t.NodePath<t.Identifier>
    | t.NodePath<t.MemberExpression>
    | t.NodePath<t.OptionalMemberExpression> = referencePath;
  let reference = binding;

  while (true) {
    const { parent } = root;
    if (!t.isMemberExpression(parent) && !t.isOptionalMemberExpression(parent))
      break;
    // A reference used as a member key is only read; only the member object
    // continues the walk that can reach an assigned member.
    if (parent.object !== root.node) break;

    let prop = getMemberExpressionPropString(parent);
    if (isAssignedMember(root.parentPath!)) {
      const object = reference.canonical;
      if (isRest(object)) {
        throw root.parentPath!.buildCodeFrameError(
          `\`${referencePath.node.name}\` is a rest element, a copy rebuilt from the value it is destructured from whenever that changes, so assigning its members would be lost. Assign the property on that value instead, or keep your own copy in a \`<let>\`.`,
        );
      }
      addAssignedProperty(object, prop);
      break;
    }
    if (prop === undefined) break;
    if (isRenderBodyRead(reference, prop)) {
      throw root.parentPath!.buildCodeFrameError(renderBodyError);
    }

    // A call passes the object it reads the function from as `this`, so a
    // rest's method reads the rest, not the value it is taken from.
    if (isInvokedFunction(root.parentPath) && !isEventOrChangeHandler(prop)) {
      break;
    }

    const sourceKey = getRestSourceKey(reference, prop);
    if (sourceKey !== undefined) {
      prop = sourceKey;
      reference = reference.aliasOf!;
    }

    root = root.parentPath as
      | t.NodePath<t.MemberExpression>
      | t.NodePath<t.OptionalMemberExpression>;

    reference = ensurePropertyAlias(reference, prop);
  }

  if (reference.type === BindingType.local) {
    reference = ensureLocalClosure(reference, ensureSection(root));
  }

  // The read may resolve elsewhere, but HTML writes one rooted at a declared
  // name as authored.
  (referencePath.node.extra ??= {}).binding = binding;
  addReadToExpression(root, reference, undefined, isInvokedFunction(root));
}

// The key that reads a rest's `key` from the value it is taken from, if one does.
function getRestSourceKey(binding: Binding, key: string) {
  if (isRest(binding)) {
    if (binding.restOffset === undefined) {
      if (!mayLeaveOut(binding, key)) return key;
    } else if (isIndexProperty(key)) {
      // A shifted array rest only mirrors the source at offset indices;
      // anything else (length, methods) belongs to the rest array itself.
      return `${+key + binding.restOffset}`;
    }
  }
}

// Assigning a member (`obj.x = 1`, `obj.x++`, `delete obj.x`, a destructuring
// target) changes its object in place, so the read must stop at that object.
function isAssignedMember(member: t.NodePath) {
  const { node, parent } = member;
  switch (parent.type) {
    case "AssignmentExpression":
    case "AssignmentPattern":
    case "ForInStatement":
    case "ForOfStatement":
      return parent.left === node;
    case "UnaryExpression":
      return parent.operator === "delete";
    case "UpdateExpression":
    case "ArrayPattern":
    case "RestElement":
      return true;
    case "ObjectProperty":
      return (
        parent.value === node && t.isObjectPattern(member.parentPath!.parent)
      );
    default:
      return false;
  }
}

export function mergeReferences<T extends t.Node>(
  section: Section,
  target: T,
  nodes: (t.Node | undefined)[],
): NonNullable<T["extra"]> & ReferencedExtra {
  return mergeInto(section, (target.extra ??= {}), nodes) as NonNullable<
    T["extra"]
  > &
    ReferencedExtra;
}

// Every expression in a tag, read as one.
export function mergeTagReferences(section: Section, tag: t.MarkoTag) {
  return mergeReferences(section, tag, getAllTagReferenceNodes(tag));
}

// Expressions a tag reads as one, with no node of their own to hold the group,
// so what is true of the group stays off each member.
export function mergeReferenceGroup(
  section: Section,
  nodes: (t.Node | undefined)[],
) {
  return mergeInto(section, {}, nodes);
}

function mergeInto(
  section: Section,
  extra: t.NodeExtra,
  nodes: (t.Node | undefined)[],
) {
  const targetExtra = extra as ReferencedExtra;
  let reads = readsByExpression.get(targetExtra) ?? undefined;
  let { retained } = targetExtra;

  for (const node of nodes) {
    if (!node) continue;
    const extra = (node.extra ??= {});
    extra.merged = targetExtra;
    // A literal has no reads but still lands in the position.
    retained ||= extra.retained;
    if (isReferencedExtra(extra)) {
      const additionalReads = readsByExpression.get(extra);
      if (additionalReads) {
        forEach(additionalReads, (read) => {
          const bindingReads = read.binding.reads!;
          bindingReads.delete(extra);
          bindingReads.set(
            targetExtra,
            push(bindingReads.get(targetExtra), read),
          );
        });

        reads = concat(reads, additionalReads);
        readsByExpression.delete(extra);
      }
    } else if (extra.dropped) {
      /* v8 ignore next -- a dropped reference is never merged into another */
      throw new Error("Cannot merge a dropped reference.");
    }
  }

  readsByExpression.set(targetExtra, reads ?? null);
  targetExtra.retained = retained;
  targetExtra.spreadFrom = getSpreadOnlyBindings(reads);
  targetExtra.section = section;

  return targetExtra;
}

function getSpreadOnlyBindings(reads: Opt<Read>) {
  if (!some(reads, isSpreadRead)) return;
  let spread: SortedOpt<Binding>;
  let other: SortedOpt<Binding>;
  forEach(reads, (read) => {
    if (isSpreadRead(read)) {
      spread = bindingUtil.add(spread, read.binding);
    } else {
      other = bindingUtil.add(other, read.binding);
    }
  });
  return bindingUtil.difference(spread, other);
}

function isSpreadRead(read: Read) {
  return read.extra.spreadFrom === read.binding;
}

// A binding's value expressions, its sources and what pruning drops unread
// when pure; a child template's binding settled, so a call site only links it.
export function setDerivedFrom(
  binding: Binding,
  expr: boolean | Opt<t.NodeExtra>,
  exprs?: KnownExprs,
) {
  if (isOwnBinding(binding)) {
    // A same template body's params derive from each of its call sites.
    const prev = binding.derivedFrom;
    binding.derivedFrom =
      expr === true
        ? undefined
        : prev
          ? expr
            ? concat(prev, expr)
            : prev
          : expr || false;
  }
  if (expr && expr !== true) {
    forEach(expr, (expr) => {
      expr.derives = push(expr.derives, binding);
      if (exprs) expr.callSiteExprs = exprs;
    });
  }
}

export const assignments = createAnalysisArray<AssignedBindingExtra>();

// An expression merged with no reads is kept as `null`, which resolves as none.
export const readsByExpression = createAnalysisMap<
  ReferencedExtra,
  OneMany<Read> | null
>();

export const referenceFinalizers = createAnalysisArray<() => void>();

// Runs once reads, assignments, pruning and sources settle, before sections
// link their closures and reasons propagate: a finalizer may add either.
export function onFinalizeReferences(finalize: () => void) {
  referenceFinalizers.push(finalize);
}

export function addRead(
  exprExtra: ReferencedExtra,
  extra: t.NodeExtra,
  exprRoot: t.NodeExtra,
  binding: Binding,
  section: Section,
  hoistSection: Section | true | undefined,
) {
  // Every read records the expression it sits in, before any merge.
  extra.exprRoot = exprRoot;
  const read: Read = {
    binding,
    holder: binding,
    extra: extra as ReadExtra,
    hoistSection,
    inOwnBody: false,
    comparedTo: undefined,
    deferred: false,
    fnRoot: undefined,
  };
  // Content no output renders keeps no binding alive: reads recorded before it
  // was dropped are untracked by `dropContent`, and later ones stop here.
  if (section.dropped) return read;
  const bindingReads = (binding.reads ??= new Map());
  bindingReads.set(exprExtra, push(bindingReads.get(exprExtra), read));
  exprExtra.section = section;
  readsByExpression.set(
    exprExtra,
    push(readsByExpression.get(exprExtra) ?? undefined, read),
  );
  return read;
}

// A dropped expression is never emitted by either output (its bindings can
// prune); an untracked one is emitted but read some other way.
export function dropNodes(node: t.Node | t.Node[]) {
  forEachNodeExtra(node, dropExpr);
}

// Dropping content drops each expression a part of it merged into, which is
// always in the same content.
function untrackNodes(node: t.Node | t.Node[]) {
  forEachNodeExtra(node, untrackCanonicalExpr);
}

function untrackCanonicalExpr(extra: ReferencedExtra) {
  untrackExpr(getCanonicalExpr(extra));
}

function forEachNodeExtra(
  node: t.Node | t.Node[],
  fn: (extra: ReferencedExtra) => void,
) {
  if (Array.isArray(node)) {
    for (const item of node) {
      fn((item.extra ??= {}) as ReferencedExtra);
    }
  } else {
    fn((node.extra ??= {}) as ReferencedExtra);
  }
}

export function dropExpr(exprExtra: ReferencedExtra) {
  exprExtra.dropped = true;
  untrackExpr(exprExtra);
}

// A merged expression is never dropped and a dropped one never merged:
// both would strand reads the target already took.
function untrackExpr(exprExtra: ReferencedExtra) {
  /* v8 ignore next 3 -- a merged reference is never dropped */
  if (exprExtra.merged) {
    throw new Error("Cannot drop a merged reference");
  }

  const reads = readsByExpression.get(exprExtra);
  if (reads) {
    readsByExpression.delete(exprExtra);
    forEach(reads, untrackRead, exprExtra);
  }
}

function untrackRead({ holder }: Read, exprExtra: ReferencedExtra) {
  // An earlier read of the same holder may have emptied it.
  if (holder.reads?.delete(exprExtra) && !holder.reads.size) {
    holder.reads = undefined;
  }
}

// Content no output renders: the expressions in it are untracked, and each body
// in it is dropped along with its section, whether created or not.
export function dropContent(body: t.MarkoTagBody) {
  const bodyExtra = (body.extra ??= {});
  bodyExtra.dropped = true;
  if (bodyExtra.section) bodyExtra.section.dropped = true;
  untrackNodes(body.params);
  dropChildren(body.body);
}

// Reads key on expression roots, the children of Marko nodes, so only the
// Marko structure is walked.
function dropChildren(
  children: t.MarkoTagBody["body"] | t.MarkoTag["attributeTags"],
) {
  for (const child of children) {
    switch (child.type) {
      case "MarkoTag":
        untrackNodes(child.name);
        if (child.arguments) untrackNodes(child.arguments);
        if (child.var) untrackNodes(child.var);
        for (const attr of child.attributes) untrackNodes(attr.value);
        dropChildren(child.attributeTags);
        dropContent(child.body);
        break;
      case "MarkoPlaceholder":
        untrackNodes(child.value);
        break;
      case "MarkoScriptlet":
        untrackNodes(child.body);
        break;
    }
  }
}

function addReadToExpression(
  root:
    | t.NodePath<t.Identifier>
    | t.NodePath<t.MemberExpression>
    | t.NodePath<t.OptionalMemberExpression>,
  binding: Binding,
  hoistSection: Section | true | undefined,
  invoked: boolean,
) {
  const { node } = root;
  const fnRoot = getFnRoot(root);
  const exprRoot = getExprRoot(fnRoot || root);
  const section = ensureSection(exprRoot);
  // Reads recorded after the owning expression merged into another node's extra
  // must land on the merge target, else its references split and the read is lost.
  const rootExtra = (exprRoot.node.extra ??= { section }) as ReferencedExtra;
  const exprExtra = getCanonicalExpr(rootExtra);
  // A read tracked after its expression was dropped (`$global`, a hoisted
  // reference) must not keep the binding alive.
  if (exprExtra.dropped) return;
  const extra = (node.extra ??= {});
  const read = addRead(
    exprExtra,
    extra,
    rootExtra,
    binding,
    section,
    hoistSection,
  );
  if (invoked) extra.invoked = true;

  const { parent } = root;
  if (
    parent.type === "BinaryExpression" &&
    (parent.operator === "===" || parent.operator === "!==")
  ) {
    read.comparedTo = (parent.left === node
      ? parent.right
      : parent.left
    ).extra ??= {};
  }

  if (!hoistSection && binding.type === BindingType.derived) {
    const babelBinding = root.scope.getBinding(binding.name);
    read.inOwnBody =
      !!babelBinding &&
      babelBinding.kind !== "param" &&
      isReferenceInOwnBody(babelBinding.path, root);
  }

  // A hoisted read spreads the getter, not the variable's properties.
  if (!hoistSection && root.parent.type === "MarkoSpreadAttribute") {
    extra.spreadFrom = binding;
  }

  if (fnRoot) {
    // Accessor bodies run when the property is observed, not when a function
    // is invoked.
    read.deferred =
      fnRoot.node.type !== "ObjectMethod" || fnRoot.node.kind === "method";
    const fnExtra = (fnRoot.node.extra ??= {}) as ReferencedFunctionExtra;
    fnExtra.section = section;
    fnExtra.exprRoot = rootExtra;
    read.fnRoot = fnExtra;
  } else if (root.scope.parent && !isMarkoRoot(root.scope.path)) {
    read.fnRoot = null;
  }
}

// The references in a tag and its child tags. `collectAttrTag`, when given,
// collects each attribute tag (and what is nested in it) in place of this walk.
export function getAllTagReferenceNodes(
  tag: t.MarkoTag,
  referenceNodes: t.Node[] = [],
  collectAttrTag?: (attrTag: t.MarkoTag) => void,
) {
  if (tag.arguments) {
    for (const arg of tag.arguments) {
      referenceNodes.push(arg);
    }
  }

  for (const attr of tag.attributes) {
    referenceNodes.push(attr.value);
  }

  for (const child of tag.body.attributeTags
    ? tag.body.body
    : tag.attributeTags) {
    switch (child.type) {
      case "MarkoTag":
        if (
          collectAttrTag &&
          t.isStringLiteral(child.name) &&
          child.name.value[0] === "@"
        ) {
          collectAttrTag(child);
        } else {
          getAllTagReferenceNodes(child, referenceNodes, collectAttrTag);
        }
        break;
      case "MarkoScriptlet":
        for (const statement of child.body) {
          referenceNodes.push(statement);
        }
        break;
    }
  }

  return referenceNodes;
}

export function createResolvedRead(
  binding: Binding,
  properties: Opt<string>,
  inOwnBody: boolean = false,
  hoistSection?: Section | true,
): ResolvedRead {
  return { binding, properties, inOwnBody, hoistSection };
}

export interface ReferencedExtra extends t.NodeExtra {
  section: Section;
}

export function isReferencedExtra(
  extra: t.NodeExtra | undefined,
): extra is ReferencedExtra {
  return !!(extra && !extra.dropped && extra.section);
}

export interface ReadExtra extends t.NodeExtra {
  exprRoot: t.NodeExtra;
}

export interface AssignedBindingExtra extends ReferencedExtra {
  assignment: Binding;
  exprRoot: t.NodeExtra;
  /** The outermost function holding it; none when that escapes into a call. */
  fnRoot: ReferencedFunctionExtra | undefined;
}

// State the client can change after resume: a resumable assignment writes it, a child's
// `<return>` computes it, or it's a `<let>` in a patch build, which keeps every `<let>`'s signal.
export function hasResumableWriter(source: Binding) {
  return (
    (isPatch() && source.type === BindingType.let) ||
    !!source.returnedBy ||
    hasResumableAssignment(source)
  );
}

// A resumed instance runs only its effects and its registered functions, so
// only an assignment inside one of those can still write on the client.
export function hasResumableAssignment(binding: Binding) {
  return some(binding.assignments, isResumableAssignment);
}

function isResumableAssignment({ exprRoot, fnRoot }: AssignedBindingExtra) {
  return !!getCanonicalExpr(exprRoot).isEffect || !!fnRoot?.reason;
}

export function isAssignedBindingExtra(
  extra: t.NodeExtra | undefined,
): extra is AssignedBindingExtra {
  return isReferencedExtra(extra) && extra.assignment !== undefined;
}

export interface RegisteredFnExtra extends ReferencedFunctionExtra {
  exprRoot: t.NodeExtra;
  name: string;
  registryId: string;
  reason: Reason;
}

// A function bound to its render's scope or to a scope holding its locals.
export function isScopeBoundFn(fn: t.FunctionExtra) {
  return !!(fn.referencesScope || fn.referencedLocalBindingsInFunction);
}

export function isRegisteredFnExtra(
  extra: t.NodeExtra | undefined,
): extra is RegisteredFnExtra {
  return (
    isReferencedExtra(extra) &&
    (extra as RegisteredFnExtra).registryId !== undefined
  );
}

// An expression's reads resolve on the extra it merges into, so these read
// that one whichever extra they are given.
export function getReferencedBindings(extra: t.NodeExtra | undefined) {
  return extra && getCanonicalExpr(extra)[kReferencedBindings];
}

// The bindings a binding derives from.
export function getBindingsDerivedFrom(binding: Binding): ReferencedBindings {
  if (binding.aliasOf) return binding.aliasOf;
  if (binding.derivedFrom) {
    return getValueReferences(binding.derivedFrom);
  }
}

// The bindings value expressions read, apart from an initial value (which a
// change never recomputes).
export function getValueReferences(
  exprs: Opt<t.NodeExtra>,
): ReferencedBindings {
  return reduce(exprs, addValueReferences);
}

export function isPureExpr(expr: t.NodeExtra) {
  return !!expr.pure;
}

export function isInitialValue(expr: t.NodeExtra | undefined) {
  return expr?.initialValueKinds !== undefined;
}

function addValueReferences(refs: ReferencedBindings, expr: t.NodeExtra) {
  // An attribute tag's expression is read through the group it merged into.
  return isReferencedExtra(getCanonicalExpr(expr)) && !isInitialValue(expr)
    ? bindingUtil.union(refs, getReferencedBindings(expr))
    : refs;
}

// Loop keys it reads (an expression root's, or a function body's): constant within their branch,
// they change only with the collection they key.
export function getConstantBindings(extra: t.NodeExtra | undefined) {
  return extra && getCanonicalExpr(extra)[kConstantBindings];
}

// What a function's body reads when invoked, resolved with its expression.
export function getReferencedBindingsInFunction(extra: t.FunctionExtra) {
  return extra[kReferencedBindingsInFunction];
}

export function getConstantBindingsInFunction(extra: t.FunctionExtra) {
  return extra[kConstantBindings];
}

// A tag's attributes share an expression. Each function reads only its own members.
export function getGlobalReadsInFunction(extra: t.FunctionExtra) {
  return isPatch() ? extra[kGlobalReads] : undefined;
}

export function setResolvedFunctionReads(
  extra: t.FunctionExtra,
  referencedBindings: ReferencedBindings,
  constantBindings: ReferencedBindings,
  globalBindings: ReferencedBindings,
) {
  extra[kGlobalReads] = globalBindings;
  extra[kReferencedBindingsInFunction] = referencedBindings;
  extra[kConstantBindings] = constantBindings;
  // A constant, like a referenced binding, is read from the scope that holds it.
  extra.referencesScope ||= !!(referencedBindings || constantBindings);
}

// The read a dynamic tag's name is, where the name is one read as written.
export function getNameRead(extra: t.NodeExtra) {
  return getCanonicalExpr(extra)[kNameRead];
}

export function setNameRead(
  extra: ReferencedExtra,
  read: ResolvedRead | undefined,
) {
  extra[kNameRead] = read;
}

export function setResolvedReads(
  extra: ReferencedExtra,
  referencedBindings: ReferencedBindings,
  constantBindings: ReferencedBindings,
  globalBindings: ReferencedBindings,
) {
  extra[kReferencedBindings] = referencedBindings;
  extra[kConstantBindings] = constantBindings;
  extra[kGlobalReads] = globalBindings;
}

// The `$global` reads an expression makes as it evaluates (each the deepest alias it reads),
// which only a patch build follows: only a patch changes `$global` after the page renders.
export function getGlobalReads(extra: t.NodeExtra | undefined) {
  return extra && isPatch() ? getCanonicalExpr(extra)[kGlobalReads] : undefined;
}

// What names an expression's `$global` signal: a script's own reads, else the `$global` keys it
// reads, so work reading the same keys shares one signal.
export function getGlobalSignalReads(
  expr: t.NodeExtra,
  reads: ReferencedBindings,
) {
  return getCanonicalExpr(expr).isEffect
    ? reads
    : reduce(reads, addGlobalKey, undefined as ReferencedBindings);
}

function addGlobalKey(keys: ReferencedBindings, read: Binding) {
  return bindingUtil.add(keys, toGlobalKey(read));
}

// The `$global` key a read is under (`$global.user` for `$global.user.name`), or `$global` itself
// for a read of the whole object.
function toGlobalKey(read: Binding) {
  while (read.aliasOf?.aliasOf) read = read.aliasOf;
  return read;
}

export function getCanonicalExpr<T extends t.NodeExtra>(extra: T): T {
  while (extra.merged) {
    extra = extra.merged as T;
  }

  return extra;
}

function addNumericPropertiesUntil(properties: SortedOpt<string>, len: number) {
  let result = properties;
  for (let i = len; i--;) {
    result = propertiesUtil.add(result, i + "");
  }
  return result;
}

export interface GlobalSignal {
  subscriptionId: string | undefined;
  refs: ReferencedBindings;
  keys: ReferencedBindings;
  intersection: Intersection | undefined;
}
