import { types as t } from "@marko/compiler";
import { getProgram, isAttributeTag } from "@marko/compiler/babel-utils";

import { ReservedId } from "../../common/types";
import {
  type Binding,
  BindingType,
  bindingUtil,
  createBinding,
  type ParamBinding,
  getDebugNames,
  ensurePropertyAlias,
  getPropertyAlias,
  isInvokeOnlyBinding,
  isOwnBinding,
  propertiesUtil,
  reserveId,
} from "./bindings";
import { setTagContentDerives } from "./content-derives";
import { generateUidIdentifier } from "./generate-uid";
import { getAccessorProp } from "./get-accessor-enums";
import { getTagName, getTagNameHint } from "./get-tag-name";
import { isOptimize, isPatch } from "./marko-config";
import {
  analyzeAttributeTags,
  type AttrTagGroup,
  type AttrTagLookup,
  type AttrTagMeta,
  getAttrTagIdentifier,
  getAttrTagPaths,
} from "./nested-attribute-tags";
import {
  forEach,
  fromIter,
  type Opt,
  push,
  some,
  type SortedOpt,
} from "./optional";
import {
  type ParamsTree,
  getAllKnownPropertyNames,
  exposeParamsTree,
  getParamsTreeAt,
  getSettledParamsTree,
  hasAllKnownProperties,
} from "./params-tree";
import {
  hasClientState,
  isPatchKeyedSlot,
  onReasonsSettled,
} from "./patch/decisions";
import { nextIdSite } from "./patch/id-sites";
import { linkNamesBodyOwner } from "./patch/refresh";
import {
  calleeKeepsInput,
  hasAwaitedParam,
  hasStructuralParam,
  patchFillsSection,
  patchMayFillSection,
  recordAwaitedParams,
  recordStructuralParams,
} from "./patch/structure";
import {
  buildGroupMaskExpr,
  getCallerGroupBit,
  getCallerGroupGuard,
} from "./patch/writers";
import {
  addAlwaysReason,
  addReasonExprs,
  addReason,
  getCallSiteSources,
  getPassedSources,
  getSourcesForExpr,
  type KnownExprs,
  mapParamReasonToExpr,
} from "./reasons";
import {
  addRead,
  dropContent,
  dropNodes,
  getAllTagReferenceNodes,
  mergeReferences,
  type ReferencedExtra,
  setDerivedFrom,
  trackParamsReferences,
  trackVarReferences,
} from "./references";
import { replaceWithStatements } from "./replace-with-statements";
import {
  absentArg,
  linkRuntimeFeature,
  callRuntime,
  importRuntimeFeature,
} from "./runtime";
import {
  getScopeAccessorLiteral,
  getScopeOffsetAccessorLiteral,
} from "./scope-accessor";
import {
  createScopeReadExpression,
  getScopeExpression,
  scopeIdentifier,
} from "./scope-read";
import { getSectionRendererIdentifier } from "./section-renderer";
import {
  ensureSection,
  ensureBodySection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  isSameOrAncestorSection,
  mayMergeWithText,
  type ParamReasonGroup,
  type Section,
} from "./sections";
import { addSetupExpr, addSetupWork } from "./setup-work";
import {
  addStatement,
  getResumeRegistryId,
  initValue,
  writeHTMLResumeStatements,
  writeSlot,
} from "./signals";
import { findSlot, ensureSlot, SlotKind } from "./slots";
import { mergeSources, type Sources } from "./sources";
import { createAnalysisArray, createOutputSectionArray } from "./state";
import { toMemberExpression, toObjectProperty } from "./to-property-name";
import {
  addDynamicAttrTagStatements,
  addAttrTag,
  appendAttrTag,
  propsToExpression,
  translateAttrs,
} from "./translate-attrs";
import translateVar, {
  buildVarChange,
  getRestPattern,
  isTagVarAssigned,
} from "./translate-var";
import {
  andGuard,
  buildGroupMask,
  getExprIfWritten,
  getWriteGuard,
  getWriteReason,
  isEverWritten,
  isGlobalOnlyRead,
} from "./write-guard";

// Bound after every tag in the section is set up, so a `<return>` a setup
// sends early reaches tags that read it only once they are set up too.
const tagVarBindings = createOutputSectionArray<t.Statement>();

const kParamsTree = Symbol("known tag params tree");
const kPassesInput = Symbol("known tag passes input");

declare module "@marko/compiler/dist/types" {
  export interface MarkoSpreadAttributeExtra {
    /** The binding it spreads, which its known child reads prop by prop. */
    knownSpread?: Binding;
  }
  export interface MarkoTagExtra {
    /** The dom binding a known tag holds its child's scope in. */
    childScopeBinding?: Binding;
    /** The section a known tag renders: another template's, a `<define>` body. */
    childSection?: Section;
    /** The child's params tree the call site was analyzed against. */
    [kParamsTree]?: ParamsTree;
    /** The call site's expressions the child's params derive from. */
    knownExprs?: KnownExprs;
    /** The call passes its input after its arguments, as written in source. */
    [kPassesInput]?: boolean;
  }
}

// A known tag's extra, which always holds its child's section and scope binding.
export interface KnownTagExtra extends t.MarkoTagExtra {
  childScopeBinding: Binding;
  childSection: Section;
}

// A recursive tag (a `<define>` or template rendering itself) waits for its
// body's analysis, as a call after a `<define>` does by position.
const recursiveTags = createAnalysisArray<t.NodePath<t.MarkoTag>>();

// `childParamsTree` is another template's settled params tree.
export function knownTagAnalyze(
  tag: t.NodePath<t.MarkoTag>,
  childSection: Section,
  childParamsTree?: ParamsTree,
) {
  analyzeAttributeTags(tag);

  const section = ensureSection(tag);
  const tagBody = tag.get("body");
  const tagExtra = (tag.node.extra ??= {}) as KnownTagExtra;
  tagExtra.textBefore = mayMergeWithText(tag, true);
  tagExtra.childScopeBinding = createBinding(
    "#childScope",
    BindingType.dom,
    section,
  );
  tagExtra.childSection = childSection;
  if (isPatch()) {
    // Children inside unpatched structure never pair from a patch.
    onReasonsSettled(() => {
      if (patchFillsSection(section)) linkRuntimeFeature("patches/child");
      // Passing the client's state for an awaited param has the client settle that `<await>`.
      if (patchMayFillSection(section) && passesClientStateToAwait(tagExtra)) {
        linkRuntimeFeature("patches/await-client-settled");
      }
    });
  }
  ensureBodySection(tagBody);
  trackParamsReferences(tagBody, BindingType.param);
  (section.knownTags ||= []).push(tagExtra);
  const varBinding = trackVarReferences(tag, BindingType.derived);
  const recursive = isSameOrAncestorSection(childSection, section);
  let exprs: KnownExprs | undefined;
  // A `<define>` body, or the template rendering itself, renders in place of
  // this call.
  if (childSection.program === section.program) {
    childSection.renderedBy = push(childSection.renderedBy, tagExtra);
    if (recursive) {
      recursiveTags.push(tag);
    } else {
      exprs = analyzeKnownTagParams(tag, exposeChildParamsTree(childSection));
    }
  } else {
    exprs = analyzeKnownTagParams(tag, childParamsTree);
  }

  if (varBinding) {
    // Tag variables emit a `_var` statement in the parent's setup.
    addSetupWork(section);
    const { childScopeBinding } = tagExtra;
    section.hasReturnedVar = true;
    varBinding.returnedBy = {
      scope: childScopeBinding,
      section: childSection,
      exprs,
    };
    reserveId(childScopeBinding, ReservedId.ScopeOffset);
    if (isTagVarAssigned(tag)) addAlwaysReason(childScopeBinding);
    // A recursive call's var derives once its content's `<return>` settles.
    if (!recursive) {
      assertReturns(tag, childSection);
      const varExpr = tagExtra.defineBodySection
        ? childSection.returnValueExpr
        : mapParamReasonToExpr(exprs!, getReturnParams(childSection));
      setDerivedFrom(varBinding, varExpr);
      if (varExpr === true) addAlwaysReason(childScopeBinding);
    }
  }
}

// Every body is analyzed now, so each recursive tag takes its callee's tree.
export function analyzeRecursiveTags() {
  for (const tag of recursiveTags) {
    const childSection = tag.node.extra!.childSection!;
    assertTerminates(tag, childSection);
    const exprs = analyzeKnownTagParams(
      tag,
      exposeChildParamsTree(childSection),
    );
    if (tag.node.var) {
      assertReturns(tag, childSection);
      const varBinding = tag.node.var.extra!.binding!;
      varBinding.returnedBy!.exprs = exprs;
      setDerivedFrom(varBinding, childSection.returnValueExpr);
    }
  }
}

// A recursive tag reached from its callee through calls alone, with no branch
// between them, renders that callee again on every render.
function assertTerminates(tag: t.NodePath<t.MarkoTag>, childSection: Section) {
  const callers = new Set([getSection(tag)]);
  for (const caller of callers) {
    if (caller === childSection) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `A ${childSection === getProgram().node.extra.section ? "template" : "`<define>`"} that renders itself outside a branch never terminates. Render \`<${getTagNameHint(tag.node)}>\` inside a branch that eventually stops, such as \`<if>\`.`,
        );
    }
    forEach(caller.renderedBy, addCaller, callers);
  }
}

function addCaller(call: KnownTagExtra, callers: Set<Section>) {
  callers.add(call.childScopeBinding.section);
}

// A body in this template is analyzed when its tree is taken: `<define>`
// rejects hoisted calls, and a recursive tag waits for program exit.
function exposeChildParamsTree(childSection: Section) {
  return childSection.params && exposeParamsTree(childSection.params, true);
}

function analyzeKnownTagParams(
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree | undefined,
) {
  const { node } = tag;
  const tagExtra = node.extra!;
  const attrExprs = new Set([tagExtra]);
  tagExtra[kParamsTree] = paramsTree;
  // Attributes beside arguments are an error, so a call with arguments passes
  // its input only to carry a body or attribute tags.
  tagExtra[kPassesInput] =
    !node.arguments?.length ||
    !!node.body.body.length ||
    !!node.attributeTags.length;
  const exprs = (tagExtra.knownExprs = analyzeParams(
    tagExtra,
    getSection(tag),
    tag,
    paramsTree,
    attrExprs,
  ));
  setTagContentDerives(
    tag,
    paramsTree?.properties?.[node.arguments?.length ?? 0]?.binding,
    exprs,
  );
  addReasonExprs(ensureSlot(tagExtra.childScopeBinding!), fromIter(attrExprs));
  return exprs;
}

// The params another template's return value is computed from, or `true` when
// it also reads state.
function getReturnParams(section: Section) {
  const sources = getSourcesForExpr(section.returnValueExpr!);
  return sources && (sources.always || !!sources.state || sources.param);
}

// A tag variable is the value its tag's content `<return>`s.
function assertReturns(tag: t.NodePath<t.MarkoTag>, childSection: Section) {
  if (!childSection.returnValueExpr) {
    throw tag
      .get("var")
      .buildCodeFrameError(
        `The \`${getTagNameHint(tag.node)}\` tag does not [\`<return>\`](https://markojs.com/docs/reference/core-tag#return) a value, so it does not support a [tag variable](https://markojs.com/docs/reference/language#tag-variables). Remove the variable, or add a \`<return>\` to the tag.`,
      );
  }
}

// Arguments are dropped when a child reads none of them nor the input after
// them; otherwise a dropped argument holds its place as undefined.
function getRenderArgs(
  tag: t.NodePath<t.MarkoTag>,
  properties: t.ObjectExpression["properties"],
) {
  const args = tag.node.arguments;
  const withInput = tag.node.extra![kPassesInput];
  const renderArgs: (t.Expression | t.SpreadElement)[] =
    args?.length && (withInput || !args.every(isDroppedNode))
      ? args.map(toRenderArg)
      : [];
  if (withInput) renderArgs.push(propsToExpression(properties));
  return renderArgs;
}

function isDroppedNode(node: t.Node) {
  return !!node.extra?.dropped;
}

function toRenderArg(arg: t.Expression | t.SpreadElement) {
  return isDroppedNode(arg) ? absentArg(0) : arg;
}

export function knownTagTranslateHTML(
  tag: t.NodePath<t.MarkoTag>,
  tagIdentifier: t.Expression,
) {
  const { node } = tag;
  const tagExtra = node.extra!;
  const childSection = tagExtra.childSection!;
  const paramsTree = getSettledParamsTree(tagExtra[kParamsTree]);

  writeHTMLResumeStatements(tag);

  const tagVar = node.var;
  const section = getSection(tag);

  const attrsTree = paramsTree?.properties?.[tag.node.arguments?.length || 0];
  const translatedAttrs =
    (paramsTree && !paramsTree.properties) || attrsTree
      ? translateAttrs(tag, attrsTree)
      : { properties: [], statements: [], contentProp: undefined };
  const { properties, statements } = translatedAttrs;

  const childScopeBinding = tagExtra.childScopeBinding!;

  let varStatement: t.Statement | undefined;
  // The child scope and owner a call's patch link names, which its page links after the call.
  let linkedScopeId: t.Identifier | undefined;
  let linkedOwnerId: t.Identifier | undefined;
  // A patch pairs the child through its scope ref, whatever the reason.
  if (isEverWritten(section, getWriteReason(childScopeBinding))) {
    const peekScopeId = generateUidIdentifier(childScopeBinding.name);
    if (isPatch() && linkNamesBodyOwner(section, childSection)) {
      linkedScopeId = t.cloneNode(peekScopeId);
      linkedOwnerId = getScopeIdIdentifier(childSection.parent!);
    }
    const childScopeSlot = findSlot(childScopeBinding)!;
    const childScopeReason = childScopeSlot.reason;
    const varId =
      tagVar &&
      childScopeReason &&
      t.stringLiteral(
        getResumeRegistryId(section, tagVar.extra?.binding, "var"),
      );
    // A patch keys the child's scope, so it writes it even for a constant group;
    // the wiring resolves where no patch fills the variable (`_unfilled_if`).
    const keyed = isPatchKeyedSlot(childScopeSlot);
    // None where no call leaves the variable unfilled, decided before the wiring is built.
    const wires =
      !keyed ||
      getCallerGroupBit(section, "_unfilled_if", childScopeReason) !== 0;
    // A global alone has no caller mask. The page wires the variable only
    // in unpatched structure, where its child subscribes to the global.
    const globalVar =
      varId && keyed && isGlobalOnlyRead(section, childScopeReason)
        ? generateUidIdentifier("unfilled")
        : undefined;
    if (globalVar) {
      statements.push(
        t.variableDeclaration("const", [
          t.variableDeclarator(globalVar, callRuntime("_unfilled_if")),
        ]),
      );
    }
    const guardVar = (expr: t.Expression) =>
      keyed
        ? andGuard(
            globalVar ||
              getCallerGroupGuard(section, "_unfilled_if", childScopeReason),
            expr,
          )
        : getExprIfWritten(section, childScopeReason!, expr);
    // After the attr statements: building attribute tags can consume scope
    // ids (eg `_resume_locals`), and the peek must see the child's root id.
    statements.push(
      t.variableDeclaration("const", [
        t.variableDeclarator(
          peekScopeId,
          isPatch()
            ? callRuntime(
                "_peek_scope_id",
                getScopeIdIdentifier(section),
                getScopeAccessorLiteral(childScopeBinding),
                t.numericLiteral(nextIdSite()),
                // Only a patch render of a section the patch fills reads these two.
                (patchFillsSection(section) &&
                  varId &&
                  wires &&
                  (globalVar || guardVar(t.numericLiteral(1)))) ||
                  absentArg(0),
                linkedOwnerId && t.cloneNode(linkedOwnerId),
              )
            : callRuntime("_peek_scope_id"),
        ),
      ]),
    );

    writeSlot(childScopeSlot, callRuntime("_existing_scope", peekScopeId));

    // Below the render call, `_var` mints the scope offset's post-render id;
    // guarded, as its registration ships only where the guard holds.
    const varCall =
      varId &&
      wires &&
      guardVar(
        callRuntime(
          "_var",
          getScopeIdIdentifier(section),
          getScopeOffsetAccessorLiteral(childScopeBinding),
          peekScopeId,
          varId,
        ),
      );
    if (varCall) varStatement = t.expressionStatement(varCall);
  } else if (isPatch()) {
    statements.push(
      t.expressionStatement(
        callRuntime(
          "_patch_child",
          t.numericLiteral(nextIdSite()),
          !isOptimize() && getScopeAccessorLiteral(childScopeBinding),
        ),
      ),
    );
  }

  if (childSection.paramReasonGroups) {
    let childGroupMask: t.Expression | undefined;
    if (isPatch()) {
      // The scope reason carries the group mask, which an instance in stateful
      // structure (patch renders skip it) needs for what its page resumes.
      childGroupMask = buildGroupMaskExpr(
        section,
        tag.node,
        getParamGroupSources(tagExtra)!,
      );
    } else {
      // Each group's serialize guard is its bit; groups sharing a guard still shift
      // it once each, since folding them into one term would only save server bytes.
      childGroupMask = buildGroupMask(
        childSection.paramReasonGroups.map((group) => {
          const reason = findSlot(
            childScopeBinding,
            SlotKind.ParamGroup,
            section,
            group,
          )?.reason;
          const guard = reason && getWriteGuard(section, reason, false)!;
          return {
            value: !guard
              ? undefined
              : guard.type === "NumericLiteral"
                ? guard.value
                : guard,
            names: getDebugNames(group),
          };
        }),
      );
    }

    if (childGroupMask) {
      statements.unshift(
        t.expressionStatement(callRuntime("_set_scope_reason", childGroupMask)),
      );
    }
  }

  const renderCall = t.callExpression(
    tagIdentifier,
    getRenderArgs(tag, properties),
  );
  if (tagVar) {
    // The render call reads attr-tag bindings, so its declaration must follow
    // the attr statements rather than precede the tag.
    translateVar(tag, renderCall, "let", statements);
    if (varStatement) statements.push(varStatement);
  } else {
    statements.push(t.expressionStatement(renderCall));
  }
  if (isPatch()) {
    statements.push(
      t.expressionStatement(
        linkedOwnerId
          ? callRuntime("_patch_child_end", linkedScopeId!, linkedOwnerId)
          : callRuntime("_patch_child_end"),
      ),
    );
  }

  replaceWithStatements(tag, statements);
}

export function knownTagTranslateDOM(
  tag: t.NodePath<t.MarkoTag>,
  getBindingIdentifier: TranslateDOMInfo["getBindingIdentifier"],
  getSetup: () => t.Expression,
) {
  const tagSection = getSection(tag);
  const { node } = tag;
  const extra = node.extra!;
  const paramsTree = getSettledParamsTree(extra[kParamsTree]);
  const childScopeBinding = extra.childScopeBinding!;
  const childSection = extra.childSection!;

  if (node.var) {
    const varBinding = node.var.extra!.binding!;
    const signal = initValue(varBinding);
    // Registered where HTML wires it, where the client reads the child's scope:
    // a patch keying that scope is no reason.
    const reason = findSlot(childScopeBinding)!.reason;
    signal.register = isGlobalOnlyRead(tagSection, reason)
      ? "global"
      : isEverWritten(tagSection, reason);
    // The `_var` setup call below references the signal.
    signal.referenced = true;
    signal.buildAssignment = (valueSection, value) =>
      buildVarChange(
        createScopeReadExpression(childScopeBinding, valueSection),
        value,
        varBinding,
      );
    // A flush creating the child seeds the wiring through its call site's setup.
    if (isPatch()) importRuntimeFeature("patches/var");
    tagVarBindings.push(
      tagSection,
      t.expressionStatement(
        callRuntime(
          "_var",
          scopeIdentifier,
          getScopeAccessorLiteral(childScopeBinding, true),
          signal.identifier,
        ),
      ),
    );
  }
  // A `<define>` body reading its owner's scope is linked to it first.
  if (childSection.readsOwner) {
    addStatement(
      "render",
      tagSection,
      undefined,
      t.assignmentExpression(
        "=",
        toMemberExpression(
          createScopeReadExpression(childScopeBinding, tagSection),
          getAccessorProp().Owner,
        ),
        getScopeExpression(tagSection, childSection.parent!),
      ),
    );
  }

  // A load tag always calls the setup it loads, with the scopes it renders in.
  if (extra.tagNameLoad || childSection.hasSetupWork) {
    addStatement(
      "render",
      tagSection,
      undefined,
      t.callExpression(
        getSetup(),
        extra.tagNameLoad
          ? [
              scopeIdentifier,
              createScopeReadExpression(childScopeBinding, tagSection),
              createScopeReadExpression(extra.nodeBinding!, tagSection),
            ]
          : [createScopeReadExpression(childScopeBinding, tagSection)],
      ),
    );
  }

  if (paramsTree) {
    writeParamsToSignals(tag, paramsTree, getTagName(tag) || "tag", {
      tagSection,
      getBindingIdentifier,
      childScopeBinding,
    });
  }
}

// Sets what a `<define>` body's calls pass for each of its params, once their
// sources settle and before anything maps a param through them. Another renderer
// reading the body on the client already makes what the body reads always.
export function settleCallSiteSources(body: Section) {
  if (body.renderedBy) {
    forEach(body.bindings, settleParamCallSiteSources, body.renderedBy);
  }
}

// Only a param merges its calls' sources, so the body's other bindings skip them.
function settleParamCallSiteSources(
  binding: Binding,
  calls: NonNullable<Section["renderedBy"]>,
) {
  if (binding.type === BindingType.param) {
    forEach(calls, addCallSiteSources, binding as ParamBinding);
  }
}

function addCallSiteSources(call: KnownTagExtra, param: ParamBinding) {
  param.callSiteSources = mergeSources(
    param.callSiteSources,
    getCallSiteSources(call.knownExprs!, param),
  );
}

export function addTagVarBindings(section: Section) {
  const bindings = tagVarBindings.get(section);
  if (bindings.length) addStatement("render", section, undefined, bindings);
}

export function addKnownTagReasons(section: Section) {
  const patch = isPatch();
  for (const tagExtra of section.knownTags || []) {
    const { childScopeBinding } = tagExtra;
    const knownExprs = tagExtra.knownExprs;
    const { childSection } = tagExtra;
    if (knownExprs && childSection.paramReasonGroups) {
      for (const group of childSection.paramReasonGroups) {
        // A group already mapped to a slot can become structural or awaited later.
        if (patch) {
          const structural = hasStructuralParam(group);
          const awaited = hasAwaitedParam(group);
          if (structural || awaited) {
            const sources = getPassedSources(
              mapParamReasonToExpr(knownExprs, group),
            );
            if (structural) recordStructuralParams(sources);
            if (awaited) recordAwaitedParams(sources);
          }
        }
        // The sources of the slot itself are already settled.
        if (!findSlot(childScopeBinding, SlotKind.ParamGroup, section, group)) {
          addReason(
            ensureSlot(childScopeBinding, SlotKind.ParamGroup, section, group),
            getCallSiteSources(knownExprs, group),
          );
        }
      }
    }
  }
}

// Whether some call of the `<define>` body passes the params what `test` holds
// of: the sources of their call-site expressions.
export function someCallPasses(
  body: Section,
  params: Sources["param"],
  test: (sources: Sources | undefined) => boolean,
) {
  return some(body.renderedBy, (call) =>
    test(getPassedSources(mapParamReasonToExpr(call.knownExprs!, params))),
  );
}

// A known tag rendering another template calls its setup in the section's
// setup: a load tag always, any other when that template has setup work.
export function callsOtherTemplateSetup(section: Section) {
  for (const tagExtra of section.knownTags || []) {
    const { childSection } = tagExtra;
    if (
      tagExtra.tagNameLoad ||
      (childSection.program !== section.program && childSection.hasSetupWork)
    ) {
      return true;
    }
  }
  return false;
}

export interface ParamGroupSources {
  /** The child params this group covers. */
  params: ParamReasonGroup;
  /** The call site's sources for this group, function-body reads included. */
  sources: Sources | undefined;
  /** The call site's expressions for this group. */
  exprs: Opt<t.NodeExtra>;
}

// Per-group sources for a known templated call site, aligned with the
// child's `paramReasonGroups` indices.
export function getParamGroupSources(
  tagExtra: t.MarkoTagExtra,
): ParamGroupSources[] | undefined {
  const groups = tagExtra.childSection!.paramReasonGroups;
  if (groups) {
    const knownExprs = tagExtra.knownExprs!;
    return groups.map((params) => {
      const exprs = mapParamReasonToExpr(knownExprs, params);
      return { params, sources: getPassedSources(exprs), exprs };
    });
  }
}

function analyzeParams(
  rootTagExtra: t.MarkoTagExtra,
  section: Section,
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree | undefined,
  rootAttrExprs: Set<t.NodeExtra>,
): KnownExprs {
  const paramsExpr: KnownExprs = {};
  if (!paramsTree) {
    dropAllTagNodes(tag.node);
    return paramsExpr;
  }

  if (!readsParamsByName(tag, paramsTree)) {
    paramsExpr.value = setDerivedFromTag(
      section,
      tag,
      paramsTree.binding,
      paramsExpr,
    );
    return paramsExpr;
  }

  const known: NonNullable<KnownExprs["known"]> = (paramsExpr.known = {});

  let i = 0;
  if (tag.node.arguments) {
    for (const arg of tag.node.arguments) {
      const argTree = paramsTree.properties[i];
      if (argTree) {
        const argValueExtra = (arg.extra ??= {});
        known[i] = { value: argValueExtra };
        rootAttrExprs.add(argValueExtra);
        addSetupExpr(section, arg);
        setDerivedFrom(argTree.binding, argValueExtra, paramsExpr);
      } else {
        dropNodes(arg);
      }

      i++;
    }
  }

  const attrsTree = paramsTree.properties[i];
  if (attrsTree && rootTagExtra[kPassesInput]) {
    known[i] = analyzeAttrs(
      rootTagExtra,
      section,
      tag,
      attrsTree,
      rootAttrExprs,
      paramsExpr,
    );
  } else {
    const args = tag.node.arguments;
    tag.node.arguments = null;
    dropAllTagNodes(tag.node);
    tag.node.arguments = args;
  }

  // A param the call passes nothing for is written `undefined` in setup.
  for (const key in paramsTree.properties) {
    if (!known[key]) {
      addSetupWork(section);
      break;
    }
  }

  return paramsExpr;
}

function analyzeAttrs(
  rootTagExtra: t.MarkoTagExtra,
  section: Section,
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree,
  rootAttrExprs: Set<t.NodeExtra>,
  rootExprs: KnownExprs,
): KnownExprs {
  const inputExpr: KnownExprs = {};
  if (!paramsTree.properties) {
    setTagAttrDerives(tag.node, paramsTree);
    inputExpr.value = setDerivedFromTag(
      section,
      tag,
      paramsTree.binding,
      rootExprs,
    );
    return inputExpr;
  }

  const known: NonNullable<KnownExprs["known"]> = (inputExpr.known = {});
  const attrTagLookup = analyzeAttributeTags(tag);
  const seen = new Set<string>();
  const remaining = getAllKnownPropertyNames(paramsTree);
  const dropReferenceNodes: t.Node[] = [];
  let restReferenceNodes: t.Node[] | undefined;

  if (attrTagLookup) {
    const nodeReferencesByGroup = new Map<
      AttrTagGroup,
      { firstTag: t.NodePath<t.MarkoTag>; referenceNodes: t.Node[] }
    >();

    const analyzeDynamicAttrTagChildGroup = (
      group: AttrTagGroup,
      child: t.NodePath<t.MarkoTag>,
    ) => {
      // Within control flow, an attribute tag the child never reads is dropped
      // with its content, while the flow around it stays.
      let groupReferences = nodeReferencesByGroup.get(group);
      if (!groupReferences) {
        nodeReferencesByGroup.set(
          group,
          (groupReferences = { firstTag: child, referenceNodes: [] }),
        );
      }
      const { referenceNodes } = groupReferences;
      const collectAttrTag = (attrTag: t.MarkoTag) =>
        collectAttrTagReferenceNodes(
          attrTag,
          attrTagLookup,
          paramsTree,
          referenceNodes,
          dropReferenceNodes,
        );
      if (isAttributeTag(child)) {
        collectAttrTag(child.node);
      } else {
        getAllTagReferenceNodes(child.node, referenceNodes, collectAttrTag);
      }
    };

    for (const attrTagName in attrTagLookup) {
      seen.add(attrTagLookup[attrTagName].name);
    }

    const attrTags = getAttrTagPaths(tag);
    for (const child of attrTags) {
      if (child.isMarkoTag()) {
        if (isAttributeTag(child)) {
          const attrTagMeta = attrTagLookup[getTagName(child)];
          const childAttrTree = getParamsTreeAt(paramsTree, attrTagMeta.name);
          if (!childAttrTree) {
            dropAttrTag(child.node, dropReferenceNodes);
          } else if (attrTagMeta.dynamic) {
            analyzeDynamicAttrTagChildGroup(attrTagMeta.group, child);
          } else if (childAttrTree === true) {
            getAllTagReferenceNodes(child.node, (restReferenceNodes ||= []));
            known[attrTagMeta.name] = {
              value: rootTagExtra as ReferencedExtra,
            };
          } else if (
            childAttrTree.properties &&
            !(attrTagMeta.repeated && childAttrTree.rest)
          ) {
            // Members read the first occurrence; only a whole read or a rest
            // reaches the others.
            if (remaining.delete(attrTagMeta.name)) {
              known[attrTagMeta.name] = analyzeAttrs(
                rootTagExtra,
                section,
                child,
                childAttrTree,
                rootAttrExprs,
                rootExprs,
              );
            } else {
              dropAttrTag(child.node, dropReferenceNodes);
            }
          } else {
            analyzeDynamicAttrTagChildGroup(attrTagMeta.group, child);
          }
        } else {
          const group = child.node.extra!.attributeTagGroup!;
          if (hasGroupReads(group, attrTagLookup, paramsTree)) {
            analyzeDynamicAttrTagChildGroup(group, child);
          } else {
            dropAttrTag(child.node, dropReferenceNodes);
          }
        }
      }
    }

    for (const [
      group,
      {
        firstTag: { node },
        referenceNodes,
      },
    ] of nodeReferencesByGroup) {
      let bindings: SortedOpt<Binding>;
      let hasRest = false;

      const trees = getGroupParamsTrees(group, attrTagLookup, paramsTree);
      for (const [, tree] of trees) {
        if (tree === true) {
          hasRest = true;
        } else {
          bindings = bindingUtil.add(bindings, tree.binding);
        }
      }

      if (hasRest) {
        const groupKnownValue: KnownExprs = {
          value: rootTagExtra as ReferencedExtra,
        };
        restReferenceNodes ||= [];
        for (const node of referenceNodes) {
          restReferenceNodes.push(node);
        }

        // A chain can mix rest members with known ones, which read the same
        // statement as the rest.
        forEach(bindings, (binding) => {
          setDerivedFrom(binding, rootTagExtra, rootExprs);
        });
        for (const [attrTagMeta, tree] of trees) {
          if (tree !== true) remaining.delete(attrTagMeta.name);
        }

        for (const name of group) {
          const attrTagMeta = attrTagLookup[name];
          known[attrTagMeta.name] = groupKnownValue;
        }
        continue;
      }

      const groupExtra = mergeReferences(section, node, referenceNodes);
      const groupKnownValue: KnownExprs = { value: groupExtra };
      rootAttrExprs.add(groupExtra);

      forEach(bindings, (binding) => {
        setDerivedFrom(binding, groupExtra, rootExprs);
      });

      for (const name of group) {
        const attrTagMeta = attrTagLookup[name];
        remaining.delete(attrTagMeta.name);
        known[attrTagMeta.name] = groupKnownValue;
      }
    }
  }

  const contentTree = getParamsTreeAt(paramsTree, "content");
  if (!contentTree) {
    dropContent(tag.node.body);
  } else if (!seen.has("content")) {
    const bodySection = getSectionForBody(tag.get("body"));
    if (bodySection) {
      seen.add("content");
      if (contentTree === true) {
        // TODO: update when supporting default params
        known.content = { value: rootTagExtra as ReferencedExtra };
      } else {
        remaining.delete("content");
        known.content = { value: undefined }; // TODO: update when supporting default params
        // The content signal call is applied unconditionally in setup.
        addSetupWork(section);
      }
    }
  }

  let knownSpread: Binding | undefined;
  let spreadReferenceNodes: t.Node[] | undefined;
  const { attributes } = tag.node;
  for (let i = attributes.length; i--;) {
    const attr = attributes[i];
    if (t.isMarkoAttribute(attr)) {
      const attrTree = getParamsTreeAt(paramsTree, attr.name);
      if (!attrTree || seen.has(attr.name)) {
        // drop references for duplicated attributes and unused attributes.
        dropReferenceNodes.push(attr.value);
        continue;
      }

      seen.add(attr.name);

      if (spreadReferenceNodes) {
        spreadReferenceNodes.push(attr.value);
      } else if (attrTree === true) {
        (restReferenceNodes ||= []).push(attr.value);
        known[attr.name] = { value: rootTagExtra as ReferencedExtra };
      } else {
        const attrExtra = (attr.value.extra ??= {}) as ReferencedExtra;
        remaining.delete(attr.name);
        known[attr.name] = { value: attrExtra };
        rootAttrExprs.add(attrExtra);
        addSetupExpr(section, attr.value);
        setDerivedFrom(attrTree.binding, attrExtra, rootExprs);
        if (isInvokeOnlyInput(attrTree.binding)) attrExtra.invokeOnly = true;
      }
    } else if (spreadReferenceNodes) {
      spreadReferenceNodes.push(attr.value);
    } else {
      knownSpread = getKnownSpread(paramsTree, attributes, i);

      if (knownSpread) {
        // Read prop by prop, so it is written as what those props read.
        (attr.extra ??= {}).knownSpread = knownSpread;
        dropNodes(attr.value);
      } else {
        (spreadReferenceNodes = restReferenceNodes || []).push(attr.value);
      }
    }
  }

  if (knownSpread) {
    for (const prop of remaining) {
      const propBinding = ensurePropertyAlias(knownSpread, prop);
      const propExtra: ReferencedExtra = { section };
      const attrTree = getParamsTreeAt(paramsTree, prop) as ParamsTree;

      known[prop] = { value: propExtra };
      rootAttrExprs.add(propExtra);
      addRead(propExtra, propExtra, propExtra, propBinding, section, undefined);
      setDerivedFrom(attrTree.binding, propExtra, rootExprs);
    }
  } else if (spreadReferenceNodes) {
    if (remaining.size || (paramsTree.rest && !paramsTree.rest.properties)) {
      inputExpr.value = mergeReferences(
        section,
        tag.node,
        spreadReferenceNodes,
      );
      rootAttrExprs.add(inputExpr.value);
      setDerivedFrom(
        paramsTree.rest?.binding || paramsTree.binding,
        inputExpr.value,
        rootExprs,
      );
    } else {
      dropNodes(spreadReferenceNodes);
    }
  } else {
    if (restReferenceNodes) {
      inputExpr.value = mergeReferences(section, tag.node, restReferenceNodes);
      rootAttrExprs.add(inputExpr.value);
      setDerivedFrom(paramsTree.rest!.binding, inputExpr.value, rootExprs);
    }

    if (remaining.size) {
      // Unset props are applied with no value (and no references) in setup.
      addSetupWork(section);
    }

    if (paramsTree.rest && !paramsTree.rest.properties) {
      // The rest signal call is keyed by the tag's merged references.
      addSetupExpr(section, tag.node);
    }
  }

  dropNodes(dropReferenceNodes);

  return inputExpr;
}

// The binding the last spread passes, when a child reading every prop by name
// reads it prop by prop: no attribute before it holds a prop it may override.
function getKnownSpread(
  paramsTree: ParamsTree,
  attributes: (t.MarkoAttribute | t.MarkoSpreadAttribute)[],
  index: number,
) {
  const binding = attributes[index].value.extra?.spreadFrom;
  if (
    !binding ||
    Array.isArray(binding) ||
    !hasAllKnownProperties(paramsTree)
  ) {
    return;
  }
  for (let i = index; i--;) {
    const attr = attributes[i];
    if (
      attr.type === "MarkoSpreadAttribute" ||
      !propertiesUtil.has(binding.excludeProperties, attr.name)
    ) {
      return;
    }
  }
  return binding;
}

// A child reading its params as one value (with a rest, or from a spread
// argument) reads them through every expression in the tag.
function readsParamsByName(
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree,
): paramsTree is ParamsTree & {
  properties: NonNullable<ParamsTree["properties"]>;
} {
  return (
    !!paramsTree.properties &&
    !paramsTree.rest &&
    !tag.node.arguments?.some(isSpreadArgument)
  );
}

function isSpreadArgument(arg: t.Expression | t.SpreadElement) {
  return arg.type === "SpreadElement";
}

function setDerivedFromTag(
  section: Section,
  tag: t.NodePath<t.MarkoTag>,
  binding: Binding,
  rootExprs: KnownExprs,
) {
  const extra = mergeReferences(
    section,
    tag.node,
    isInvokeOnlyInput(binding)
      ? collectInvokeOnlyInputNodes(tag.node)
      : getAllTagReferenceNodes(tag.node),
  );
  setDerivedFrom(binding, extra, rootExprs);
  return extra;
}

// A tag passing its attributes as one input: each derives what `inputTree` reads
// it by, a property, or the input itself where it or a rest of it is read whole.
export function setTagAttrDerives(tag: t.MarkoTag, inputTree: ParamsTree) {
  for (const attr of tag.attributes) {
    const attrTree =
      attr.type === "MarkoAttribute" && getParamsTreeAt(inputTree, attr.name);
    if (attrTree) {
      setDerivedFrom(
        attrTree === true ? inputTree.binding : attrTree.binding,
        (attr.value.extra ??= {}),
      );
    }
  }
}

// A child in another template that only ever invokes this input; same-program
// params trees may be mid-analysis with incomplete reads, so are skipped.
function isInvokeOnlyInput(binding: Binding) {
  return !isOwnBinding(binding) && isInvokeOnlyBinding(binding);
}

// Collects a tag's reference nodes, making the input it passes `invokeOnly`:
// its attributes and its attribute tags', never what its control flow reads.
function collectInvokeOnlyInputNodes(
  tag: t.MarkoTag,
  referenceNodes: t.Node[] = [],
) {
  for (const attr of tag.attributes) {
    (attr.value.extra ??= {}).invokeOnly = true;
  }
  return getAllTagReferenceNodes(tag, referenceNodes, (attrTag) =>
    collectInvokeOnlyInputNodes(attrTag, referenceNodes),
  );
}

// A child reading no attribute of a tag leaves every expression, attribute tag
// and content in it emitted by neither output.
function dropAllTagNodes(tag: t.MarkoTag) {
  const nodes: t.Node[] = [];
  dropContent(tag.body);
  dropNodes(
    getAllTagReferenceNodes(tag, nodes, (attrTag) =>
      dropAttrTag(attrTag, nodes),
    ),
  );
}

// An attribute tag the child reads collects into `referenceNodes`, except for
// the attribute tags nested in it that the child never reads.
function collectAttrTagReferenceNodes(
  attrTag: t.MarkoTag,
  attrTagLookup: AttrTagLookup,
  paramsTree: ParamsTree | true,
  referenceNodes: t.Node[],
  dropReferenceNodes: t.Node[],
) {
  const attrTagTree = getParamsTreeAt(
    paramsTree,
    attrTagLookup[(attrTag.name as t.StringLiteral).value].name,
  );
  if (attrTagTree) {
    if (!getParamsTreeAt(attrTagTree, "content")) {
      dropContent(attrTag.body);
    }
    // Read whole, so the child reads every attribute tag nested in it.
    if (attrTagTree !== true && isInvokeOnlyInput(attrTagTree.binding)) {
      collectInvokeOnlyInputNodes(attrTag, referenceNodes);
    } else {
      getAllTagReferenceNodes(attrTag, referenceNodes, (nestedAttrTag) =>
        collectAttrTagReferenceNodes(
          nestedAttrTag,
          attrTag.extra!.attrTagLookup!,
          attrTagTree,
          referenceNodes,
          dropReferenceNodes,
        ),
      );
    }
  } else {
    dropAttrTag(attrTag, dropReferenceNodes);
  }
}

// Neither output emits an attribute tag or control flow the child never reads,
// nor anything nested in it.
function dropAttrTag(tag: t.MarkoTag, dropReferenceNodes: t.Node[]) {
  dropReferenceNodes.push(tag);
  // Control flow holds attribute tags, which this walk reaches, not content.
  if (!tag.body.attributeTags) dropContent(tag.body);
  getAllTagReferenceNodes(tag, dropReferenceNodes, (attrTag) =>
    dropAttrTag(attrTag, dropReferenceNodes),
  );
}

type TranslateDOMInfo = {
  tagSection: Section;
  getBindingIdentifier: (
    binding: Binding,
    preferredName?: string,
    directContent?: boolean,
  ) => t.Identifier;
  childScopeBinding: Binding;
};

function writeParamsToSignals(
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree,
  hint: string,
  info: TranslateDOMInfo,
) {
  if (!readsParamsByName(tag, paramsTree)) {
    const tagExtra = tag.node.extra;
    const tagInputIdentifier = info.getBindingIdentifier(
      paramsTree.binding,
      `${hint}_params`,
    );
    const translatedAttrs = translateAttrs(tag);

    if (translatedAttrs.statements.length) {
      addStatement(
        "render",
        info.tagSection,
        tagExtra,
        translatedAttrs.statements,
      );
    }

    writeToSignal(
      info,
      tagInputIdentifier,
      tagExtra,
      t.arrayExpression(getRenderArgs(tag, translatedAttrs.properties)),
    );
    return;
  }

  let i = 0;
  if (tag.node.arguments) {
    for (const arg of tag.node.arguments) {
      const argTree = paramsTree.properties[i];
      if (argTree) {
        writeToSignal(
          info,
          info.getBindingIdentifier(argTree.binding, `${hint}_param_${i}`),
          arg.extra, // TODO: pretty sure content needs to have the reference group of it's param defaults.
          arg as t.Expression,
          true,
        );
      }

      i++;
    }
  }

  const attrsTree = paramsTree.properties[i];
  const { known } = tag.node.extra!.knownExprs!;
  if (attrsTree && tag.node.extra![kPassesInput]) {
    writeAttrsToSignals(tag, attrsTree, known![i], `${hint}_input`, info);
  }

  // A param the call passes nothing for is undefined, as the server leaves it.
  for (const key in paramsTree.properties) {
    if (!known![key]) {
      writeToSignal(
        info,
        info.getBindingIdentifier(
          paramsTree.properties[key].binding,
          `${hint}_param_${key}`,
        ),
        undefined,
        undefined,
        true,
      );
    }
  }
}

function applyAttrObject(
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree,
  tagInputIdentifier: t.Identifier,
  info: TranslateDOMInfo,
) {
  const tagExtra = tag.node.extra;
  const statements: t.Statement[] = [];
  let translatedProps: t.Expression | undefined;

  if (isAttributeTag(tag)) {
    // Analysis merges every occurrence's references into the first, so its
    // signal builds them all.
    const attrTagName = getTagName(tag);
    for (const attrTag of (tag.parentPath as t.NodePath<t.MarkoTag>).get(
      "attributeTags",
    )) {
      if (attrTag.isMarkoTag() && getTagName(attrTag) === attrTagName) {
        translatedProps = appendAttrTag(
          translatedProps,
          t.objectExpression(
            translateAttrs(attrTag, paramsTree, statements).properties,
          ),
        );
      }
    }
  } else {
    translatedProps = propsToExpression(
      translateAttrs(tag, paramsTree, statements).properties,
    );
  }

  if (statements.length) {
    addStatement("render", info.tagSection, tagExtra, statements);
  }

  writeToSignal(info, tagInputIdentifier, tagExtra, translatedProps!, true);
}

function writeAttrsToSignals(
  tag: t.NodePath<t.MarkoTag>,
  paramsTree: ParamsTree,
  exprs: KnownExprs,
  hint: string,
  info: TranslateDOMInfo,
) {
  if (!paramsTree.properties) {
    applyAttrObject(
      tag,
      paramsTree,
      info.getBindingIdentifier(paramsTree.binding, hint),
      info,
    );

    return;
  }

  const attrTagLookup = analyzeAttributeTags(tag);
  const seen = new Set<string>();
  const tagExtra = tag.node.extra;
  const remaining = getAllKnownPropertyNames(paramsTree);
  const contentProps: t.ObjectExpression["properties"] = [];

  if (attrTagLookup) {
    const attrTags = tag.get("attributeTags");
    const statementsByGroup = new Map<
      AttrTagGroup,
      {
        expr: t.NodeExtra | undefined;
        statements: t.Statement[];
      }
    >();

    const translateDynamicAttrTagChildInGroup = (
      group: AttrTagGroup,
      index: number,
    ) => {
      const child = attrTags[index];
      let statements = statementsByGroup.get(group)?.statements;
      if (!statements) {
        statements = [];
        statementsByGroup.set(group, {
          expr: child.node.extra,
          statements,
        });
      }

      return addDynamicAttrTagStatements(
        attrTags,
        index,
        attrTagLookup,
        statements,
        paramsTree,
      );
    };

    // The rest input keeps the `translateAttrs` key order HTML passes:
    // attributes, then dynamic attribute tags, static ones, and content.
    for (const attrTagName in attrTagLookup) {
      const attrTagMeta = attrTagLookup[attrTagName];
      seen.add(attrTagMeta.name);
      if (
        attrTagMeta.dynamic &&
        getParamsTreeAt(paramsTree, attrTagMeta.name) === true
      ) {
        contentProps.push(
          toObjectProperty(attrTagMeta.name, getAttrTagIdentifier(attrTagMeta)),
        );
      }
    }

    for (let i = 0; i < attrTags.length; i++) {
      const child = attrTags[i];
      if (child.isMarkoTag()) {
        if (isAttributeTag(child)) {
          const attrTagMeta = attrTagLookup[getTagName(child)];
          const childAttrTree = getParamsTreeAt(paramsTree, attrTagMeta.name);
          if (!childAttrTree) {
            // ignore
          } else if (attrTagMeta.dynamic) {
            i = translateDynamicAttrTagChildInGroup(attrTagMeta.group, i);
          } else if (childAttrTree === true) {
            const statements: t.Statement[] = [];
            const translatedAttrs = translateAttrs(child, true, statements);

            addStatement("render", info.tagSection, tagExtra, statements);

            addAttrTag(
              contentProps,
              attrTagMeta,
              t.objectExpression(translatedAttrs.properties),
            );
          } else if (exprs.known![attrTagMeta.name].known) {
            // Analysis read its members from the one occurrence it kept.
            remaining.delete(attrTagMeta.name);
            writeAttrsToSignals(
              child,
              childAttrTree,
              exprs.known![attrTagMeta.name],
              `${hint}_${attrTagMeta.name}`,
              info,
            );
          } else if (remaining.delete(attrTagMeta.name)) {
            // Like HTML, the first occurrence passes the whole `attrTags` value.
            applyAttrObject(
              child,
              childAttrTree,
              info.getBindingIdentifier(
                childAttrTree.binding,
                `${hint}_${attrTagMeta.name}`,
              ),
              info,
            );
          }
        } else {
          const group = child.node.extra!.attributeTagGroup!;
          if (hasGroupReads(group, attrTagLookup, paramsTree)) {
            i = translateDynamicAttrTagChildInGroup(group, i);
          }
        }
      }
    }

    for (const [group, { expr, statements }] of statementsByGroup) {
      const trees = getGroupParamsTrees(group, attrTagLookup, paramsTree);
      const hasRest = trees.some(isRestTree);

      addStatement("render", info.tagSection, hasRest ? tagExtra : expr, [
        t.variableDeclaration("let", trees.map(toAttrTagDeclarator)),
        ...statements,
      ]);

      for (const [attrTagMeta, tree] of trees) {
        if (tree !== true) {
          remaining.delete(attrTagMeta.name);
          writeToSignal(
            info,
            info.getBindingIdentifier(
              tree.binding,
              `${hint}_${attrTagMeta.name}`,
            ),
            hasRest ? tagExtra : expr,
            getAttrTagIdentifier(attrTagMeta),
          );
        }
      }
    }
  }

  const contentTree = getParamsTreeAt(paramsTree, "content");
  if (!seen.has("content") && contentTree) {
    const bodySection = getSectionForBody(tag.get("body"));
    if (bodySection) {
      seen.add("content");
      const bodyValue = t.callExpression(
        getSectionRendererIdentifier(bodySection)!,
        [scopeIdentifier],
      );
      if (contentTree === true) {
        contentProps.push(toObjectProperty("content", bodyValue));
      } else {
        remaining.delete("content");
        // The direct content signal applies no parameters, so it can only be
        // used when the body declares none.
        const directContent = !bodySection.params;
        writeToSignal(
          info,
          info.getBindingIdentifier(
            contentTree.binding,
            `${hint}_content`,
            directContent,
          ),
          undefined, // TODO: pretty sure content needs to have the reference group of it's param defaults.
          bodyValue,
          true,
        );
      }
    }
  }

  let knownSpread: Binding | undefined;
  let hasSpread = false;
  const attrProps: t.ObjectExpression["properties"] = [];

  const staticAttrs: t.MarkoAttribute[] = [];
  const { attributes } = tag.node;
  for (let i = attributes.length; i--;) {
    const attr = attributes[i];
    if (t.isMarkoAttribute(attr)) {
      const attrTree = getParamsTreeAt(paramsTree, attr.name);
      if (!attrTree || seen.has(attr.name)) {
        continue;
      }

      seen.add(attr.name);

      if (hasSpread || attrTree === true) {
        attrProps.push(toObjectProperty(attr.name, attr.value));
      } else {
        staticAttrs.push(attr);
      }
    } else if (attr.extra?.knownSpread) {
      knownSpread = attr.extra.knownSpread;
    } else {
      hasSpread = true;
      attrProps.push(t.spreadElement(attr.value));
    }
  }

  // Attributes were gathered last to first so the last duplicate wins.
  const inputProps = attrProps.reverse().concat(contentProps);

  for (let i = staticAttrs.length; i--;) {
    const attr = staticAttrs[i];
    const attrSignal = getSignalIdentifier(info, paramsTree, hint, attr.name);
    remaining.delete(attr.name);
    writeToSignal(
      info,
      attrSignal,
      attr.value.extra,
      attr.value, // TODO: use spreadBinding property alias after we optimize `in`
      true,
    );
  }

  if (knownSpread) {
    for (const prop of remaining) {
      const propSignal = getSignalIdentifier(info, paramsTree, hint, prop);
      const propBinding = getPropertyAlias(knownSpread, prop)!;
      writeToSignal(
        info,
        propSignal,
        exprs.known![prop].value,
        createScopeReadExpression(propBinding, info.tagSection),
        true,
      );
    }
  } else if (
    hasSpread &&
    (remaining.size || (paramsTree.rest && !paramsTree.rest.properties))
  ) {
    const spreadExpr = propsToExpression(inputProps);
    let spreadId = spreadExpr;

    if (!isSimpleReference(spreadExpr)) {
      spreadId = generateUidIdentifier(`${hint}_spread`);
      addStatement(
        getParamCallType(info, tagExtra),
        info.tagSection,
        tagExtra,
        [
          t.variableDeclaration("const", [
            t.variableDeclarator(spreadId, spreadExpr),
          ]),
        ],
      );
    }

    for (const name of remaining) {
      writeToSignal(
        info,
        getSignalIdentifier(info, paramsTree, hint, name),
        tagExtra,
        toMemberExpression(t.cloneNode(spreadId, true), name),
      );
    }

    if (paramsTree.rest && !paramsTree.rest.properties) {
      const rest = paramsTree.rest.binding;
      const restId = t.identifier(rest.name);
      writeToSignal(
        info,
        info.getBindingIdentifier(rest, hint + "_$rest"),
        tagExtra,
        t.callExpression(
          t.arrowFunctionExpression(
            [getRestPattern(rest, restId, paramsTree.binding, true)],
            restId,
          ),
          [spreadId],
        ),
        true,
      );
    }
  } else {
    for (const name of remaining) {
      writeToSignal(
        info,
        getSignalIdentifier(info, paramsTree, hint, name),
        undefined,
      );
    }

    if (paramsTree.rest && !paramsTree.rest.properties) {
      writeToSignal(
        info,
        info.getBindingIdentifier(paramsTree.rest.binding, hint + "_$rest"),
        tagExtra,
        t.objectExpression(inputProps),
        true,
      );
    }
  }

  // No attribute holds a key the rest leaves out, which is always `undefined`.
  const { rest } = paramsTree;
  if (rest?.properties) {
    for (const name in rest.properties) {
      if (propertiesUtil.has(rest.binding.excludeProperties, name)) {
        writeToSignal(
          info,
          info.getBindingIdentifier(
            rest.properties[name].binding,
            `${hint}_${name}`,
          ),
          undefined,
        );
      }
    }
  }
}

// Calls a child signal with the child scope (and the value it takes) when
// what `expr` references changes.
function writeToSignal(
  info: TranslateDOMInfo,
  signal: t.Identifier,
  expr: t.NodeExtra | undefined,
  value?: t.Expression,
  isPure?: boolean,
) {
  const scope = createScopeReadExpression(
    info.childScopeBinding,
    info.tagSection,
  );
  addStatement(
    getParamCallType(info, expr),
    info.tagSection,
    expr,
    t.callExpression(signal, value ? [scope, value] : [scope]),
    isPure,
  );
}

// A call into a child's param signal the child patches itself (holes it writes,
// its own fills) is a patch statement, which `fillFn` skips.
function getParamCallType(
  info: TranslateDOMInfo,
  expr: t.NodeExtra | undefined,
) {
  return calleeKeepsInput(info.tagSection, expr) ? "patch" : "render";
}

// The child signal setting the prop `name` of `paramsTree`.
function getSignalIdentifier(
  info: TranslateDOMInfo,
  paramsTree: ParamsTree,
  hint: string,
  name: string,
) {
  return info.getBindingIdentifier(
    (getParamsTreeAt(paramsTree, name) as ParamsTree).binding,
    `${hint}_${name}`,
  );
}

function isSimpleReference(expr: t.Expression): boolean {
  switch (expr.type) {
    case "Identifier":
      return true;
    case "MemberExpression":
      return !expr.computed && isSimpleReference(expr.object);
    default:
      return false;
  }
}

function hasGroupReads(
  group: AttrTagGroup,
  attrTagLookup: AttrTagLookup,
  paramsTree: ParamsTree,
) {
  return group.some(
    (name) => !!getParamsTreeAt(paramsTree, attrTagLookup[name].name),
  );
}

// The attribute tags of a group the child reads, with the params tree of each.
function getGroupParamsTrees(
  group: AttrTagGroup,
  attrTagLookup: AttrTagLookup,
  paramsTree: ParamsTree,
) {
  const trees: [AttrTagMeta, ParamsTree | true][] = [];
  for (const name of group) {
    const attrTagMeta = attrTagLookup[name];
    const tree = getParamsTreeAt(paramsTree, attrTagMeta.name);
    if (tree) trees.push([attrTagMeta, tree]);
  }
  return trees;
}

function isRestTree([, tree]: [AttrTagMeta, ParamsTree | true]) {
  return tree === true;
}

function toAttrTagDeclarator([attrTagMeta]: [AttrTagMeta, ParamsTree | true]) {
  return t.variableDeclarator(getAttrTagIdentifier(attrTagMeta));
}

function passesClientStateToAwait({ knownExprs, childSection }: KnownTagExtra) {
  return (
    !!knownExprs &&
    hasClientState(
      getPassedSources(
        mapParamReasonToExpr(knownExprs, childSection.awaitedParams),
      ),
    )
  );
}
