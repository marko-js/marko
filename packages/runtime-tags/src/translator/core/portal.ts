import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoAttributeTags,
  assertNoParams,
  assertNoVar,
  getProgram,
  type Tag,
} from "@marko/compiler/babel-utils";

import {
  getEventType,
  isEventHandler,
  isNotNullishOrFalse,
} from "../../common/helpers";
import {
  assertNoSpreadAttrs,
  buildDuplicateAttrError,
  coreTagLink,
  isValueAttr,
} from "../util/assert";
import { type Binding, BindingType, createBinding } from "../util/bindings";
import { initBranchSection } from "../util/branch-tag";
import evaluate, { isConfident } from "../util/evaluate";
import { generateUid, generateUidIdentifier } from "../util/generate-uid";
import { getAccessorPrefix } from "../util/get-accessor-enums";
import { isCoreTagName } from "../util/is-core-tag";
import { type Opt, push } from "../util/optional";
import { addReasonExprs } from "../util/reasons";
import {
  addRead,
  dropNodes,
  isReferenceHoisted,
  mergeReferences,
  setDerivedFrom,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import {
  callDebugRuntime,
  callRuntime,
  importRuntimeFeature,
} from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import {
  getPrefixedScopeAccessor,
  getScopeAccessorLiteral,
} from "../util/scope-accessor";
import { createScopeReadExpression, scopeIdentifier } from "../util/scope-read";
import {
  branchRendererArgs,
  type ControlFlowTagExtra,
  ensureBodySection,
  ensureSection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  type Section,
} from "../util/sections";
import { addSetupExpr, addSetupWork } from "../util/setup-work";
import {
  addHTMLEffectCall,
  addStatement,
  addValue,
  getResumeRegistryId,
  getSignal,
  initValue,
  trimEmptyArgs,
  writeHTMLResumeStatements,
} from "../util/signals";
import { ensureSlot } from "../util/slots";
import { createAnalysisKeyedCounter } from "../util/state";
import { toOnlyExpressionOrBlock } from "../util/to-only-or-block";
import { toMemberExpression } from "../util/to-property-name";
import { translateByTarget } from "../util/visitors";
import { getWriteGuard, getWriteReason } from "../util/write-guard";
import * as writer from "../util/writer";
import {
  getDelimitedAttrItems,
  getDelimitedAttrMeta,
  isLiteralPart,
} from "../visitors/tag/native-tag";

const kStaticTarget = Symbol("<portal> static target");
const kHasBody = Symbol("<portal> has body");
const kHasAttrs = Symbol("<portal> has attrs");
const kHasStaticAttrs = Symbol("<portal> has static attrs");
const kHasEvents = Symbol("<portal> has events");
const kResumeBinding = Symbol("<portal> resume cleanup binding");
const kTargetBinding = Symbol("<portal> target binding");
const kTargetAlias = Symbol("<portal> target alias");
const kBodyTargetExtra = Symbol("<portal> body target extra");
const kTargetSlot = Symbol("<portal> target slot");
const kMaskSlots = Symbol("<portal> mask slots");
const kPortalSlot = Symbol("<portal> attr slot");
const kDecomposedMaskStart = Symbol("<portal> decomposed bit start");
const kStaticAttr = Symbol("<portal> static active attr");
const kStaticInactive = Symbol("<portal> static inactive attr");

const BITS_PER_MASK = 30;
const portalSlotCounter = createAnalysisKeyedCounter();

declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kStaticTarget]?: string;
    [kHasBody]?: boolean;
    [kHasAttrs]?: boolean;
    [kHasStaticAttrs]?: boolean;
    [kHasEvents]?: boolean;
    [kResumeBinding]?: Binding;
    [kTargetBinding]?: Binding;
    [kTargetAlias]?: Binding;
    [kBodyTargetExtra]?: t.NodeExtra;
    [kTargetSlot]?: number;
    [kMaskSlots]?: number[];
  }
  export interface MarkoAttributeExtra {
    [kPortalSlot]?: number;
    [kDecomposedMaskStart]?: number;
    [kStaticAttr]?: boolean;
    [kStaticInactive]?: boolean;
  }
}

interface DecomposedItem {
  kind: "class" | "style" | "attr";
  key: string;
  value: t.Expression;
  maskSlot: number;
  bit: number;
  attrExtra: t.NodeExtra | undefined;
}

interface StaticAttrEntry {
  kind: "class" | "style" | "attr";
  key: string;
  value?: t.Expression;
}

interface OpaqueAttrEntry {
  kind: "class" | "style";
  slot: number;
  value: t.Expression;
  attrExtra: t.NodeExtra | undefined;
}

interface EventAttrEntry {
  type: string;
  slot: number;
  value: t.Expression;
  attrExtra: t.NodeExtra | undefined;
}

function getFastTargetExpr(staticTarget: string | undefined) {
  switch (staticTarget) {
    case "html":
      return t.memberExpression(
        t.identifier("document"),
        t.identifier("documentElement"),
      );
    case "body":
      return t.memberExpression(t.identifier("document"), t.identifier("body"));
    case "head":
      return t.memberExpression(t.identifier("document"), t.identifier("head"));
  }
}

function portalSlotMember(scope: t.Expression, slot: number) {
  return toMemberExpression(scope, getAccessorPrefix().Portal + slot);
}

function canUnmount(section: Section) {
  return !!section.parent || !getProgram().node.extra.page;
}

function getDecomposableItems(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  value: t.Expression,
) {
  const meta = getDelimitedAttrMeta(tag, name, value);
  const items = getDelimitedAttrItems(name, meta);
  if (
    items &&
    meta.staticParts.every(isLiteralPart) &&
    items.every((item) => isLiteralPart(item.key))
  ) {
    return {
      staticParts: meta.staticParts as string[],
      items: items as { key: string; value: t.Expression }[],
    };
  }
  return undefined;
}

function collectPortalEntries(
  tag: t.NodePath<t.MarkoTag>,
  valueAttr: t.MarkoAttribute,
  maskSlots: number[],
) {
  const staticAttrs: StaticAttrEntry[] = [];
  const decomposed: DecomposedItem[] = [];
  const opaque: OpaqueAttrEntry[] = [];
  const events: EventAttrEntry[] = [];

  for (const attr of tag.node.attributes as t.MarkoAttribute[]) {
    if (attr === valueAttr) continue;
    const attrExtra = attr.extra;
    if (isEventHandler(attr.name)) {
      events.push({
        type: getEventType(attr.name),
        slot: attrExtra![kPortalSlot]!,
        value: attr.value,
        attrExtra,
      });
    } else if (attr.name === "class" || attr.name === "style") {
      const dec = getDecomposableItems(tag, attr.name, attr.value);
      if (dec) {
        for (const part of dec.staticParts) {
          const key =
            attr.name === "class" ? part.trim().replace(/\s+/g, " ") : part;
          if (key) staticAttrs.push({ kind: attr.name, key });
        }
        let bitIdx = attrExtra?.[kDecomposedMaskStart] ?? 0;
        for (const item of dec.items) {
          decomposed.push({
            kind: attr.name,
            key: item.key,
            value: item.value,
            maskSlot: maskSlots[Math.floor(bitIdx / BITS_PER_MASK)],
            bit: 1 << (bitIdx % BITS_PER_MASK),
            attrExtra: attr.value.extra,
          });
          bitIdx++;
        }
      } else {
        opaque.push({
          kind: attr.name,
          slot: attrExtra![kPortalSlot]!,
          value: attr.value,
          attrExtra,
        });
      }
    } else if (attrExtra?.[kStaticInactive]) {
      continue;
    } else if (attrExtra?.[kStaticAttr]) {
      staticAttrs.push({ kind: "attr", key: attr.name, value: attr.value });
    } else {
      const bitIdx = attrExtra![kDecomposedMaskStart]!;
      decomposed.push({
        kind: "attr",
        key: attr.name,
        value: attr.value,
        maskSlot: maskSlots[Math.floor(bitIdx / BITS_PER_MASK)],
        bit: 1 << (bitIdx % BITS_PER_MASK),
        attrExtra,
      });
    }
  }

  return { staticAttrs, decomposed, opaque, events };
}

export default {
  analyze(tag) {
    assertNoVar(tag);
    assertNoArgs(
      tag,
      'Write the target selector as a value attribute instead: `<portal="body" .../>`.',
    );
    assertNoParams(tag);
    assertNoSpreadAttrs(tag);
    assertNoAttributeTags(tag);

    const { node } = tag;
    const tagBody = tag.get("body");
    const hasBody = node.body.body.length > 0;
    const seen = new Set<string>();
    const attributes = node.attributes as t.MarkoAttribute[];
    let valueAttr: t.MarkoAttribute | undefined;

    for (const attr of attributes) {
      if (seen.has(attr.name)) {
        throw buildDuplicateAttrError(tag, attr);
      }
      seen.add(attr.name);

      if (attr.name === "value") {
        valueAttr = attr;
      } else if (attr.name === "content") {
        throw tag.hub.buildError(
          attr,
          `The ${coreTagLink(tag)} does not support a \`content\` attribute; pass content in its body instead.`,
        );
      } else if (!isEventHandler(attr.name) && attr.name.endsWith("Change")) {
        throw tag.hub.buildError(
          attr,
          `The ${coreTagLink(tag)} does not support controllable attribute \`${attr.name}\`.`,
        );
      }
    }

    if (!valueAttr) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} requires a target CSS selector as its value attribute, e.g. \`<portal="body" .../>\`.`,
        );
    }

    if (hasBody) {
      assertNotInsideShow(tag);
      getProgram().node.extra.hasBodyPortal = true;
    }

    const targetEval = evaluate(valueAttr.value);
    let staticTarget: string | undefined;
    if (isConfident(targetEval)) {
      const computed = targetEval.computed;
      if (typeof computed !== "string" || !computed.trim()) {
        throw tag.hub.buildError(
          valueAttr.value,
          `The ${coreTagLink(tag)} target must be a non-empty CSS selector string.`,
        );
      }
      staticTarget = computed.trim();
      if (hasBody && staticTarget.toLowerCase() === "html") {
        throw tag.hub.buildError(
          valueAttr.value,
          `A ${coreTagLink(tag)} targeting \`"html"\` cannot have body content; only attributes, classes, styles, and event handlers are supported on \`<html>\`.`,
        );
      }
    }

    const section = ensureSection(tag);
    const tagExtra = (node.extra ??= {}) as ControlFlowTagExtra;
    tagExtra[kStaticTarget] = staticTarget;
    tagExtra[kHasBody] = hasBody;

    const targetExpr = valueAttr.value;
    const targetExtra = (targetExpr.extra ??= {});

    let hasAttrs = false;
    let hasStaticAttrs = false;
    let hasEvents = false;
    let decomposedCount = 0;
    let updateExprs: Opt<t.NodeExtra>;
    const dynamicSharedNodes: t.Node[] = [];

    for (const attr of attributes) {
      if (attr === valueAttr) continue;
      const attrExtra = (attr.extra ??= {});

      if (isEventHandler(attr.name)) {
        hasEvents = true;
        attrExtra[kPortalSlot] = portalSlotCounter.next(section.name);
        const merged = mergeReferences(section, attr, [attr.value]);
        merged.isEffect = true;
        merged.consumed = true;
      } else if (attr.name === "class" || attr.name === "style") {
        const dec = getDecomposableItems(tag, attr.name, attr.value);
        if (dec) {
          if (dec.staticParts.length) {
            hasAttrs = true;
            hasStaticAttrs = true;
          }
          if (dec.items.length) {
            hasAttrs = true;
            attrExtra[kDecomposedMaskStart] = decomposedCount;
            decomposedCount += dec.items.length;
            if (staticTarget) {
              updateExprs = push(updateExprs, (attr.value.extra ??= {}));
            } else {
              dynamicSharedNodes.push(attr.value);
            }
          }
        } else {
          hasAttrs = true;
          attrExtra[kPortalSlot] = portalSlotCounter.next(section.name);
          if (staticTarget) {
            mergeReferences(section, attr, [attr.value]);
            updateExprs = push(updateExprs, attrExtra);
          } else {
            dynamicSharedNodes.push(attr.value);
          }
        }
      } else {
        const valEval = evaluate(attr.value);
        if (isConfident(valEval)) {
          if (isNotNullishOrFalse(valEval.computed)) {
            hasAttrs = true;
            hasStaticAttrs = true;
            attrExtra[kStaticAttr] = true;
          } else {
            attrExtra[kStaticInactive] = true;
          }
        } else {
          hasAttrs = true;
          attrExtra[kDecomposedMaskStart] = decomposedCount++;
          if (staticTarget) {
            mergeReferences(section, attr, [attr.value]);
            updateExprs = push(updateExprs, attrExtra);
          } else {
            dynamicSharedNodes.push(attr.value);
          }
        }
      }
    }

    const maskSlots: number[] = [];
    for (
      let i = 0, len = Math.ceil(decomposedCount / BITS_PER_MASK);
      i < len;
      i++
    ) {
      maskSlots.push(portalSlotCounter.next(section.name));
    }
    tagExtra[kMaskSlots] = maskSlots;
    tagExtra[kHasAttrs] = hasAttrs;
    tagExtra[kHasStaticAttrs] = hasStaticAttrs;
    tagExtra[kHasEvents] = hasEvents;

    const isFastTarget = !!getFastTargetExpr(staticTarget);
    const splitTarget =
      !staticTarget && hasBody && dynamicSharedNodes.length > 0;
    if (!staticTarget) {
      if (splitTarget) {
        const valueAttrPath = tag
          .get("attributes")
          .find((a) => isValueAttr(a.node))!;
        const valueBinding = t.isIdentifier(targetExpr)
          ? tag.scope.getBinding(targetExpr.name)
          : undefined;
        const aliased =
          valueBinding?.identifier.extra?.binding &&
          valueBinding.identifier.extra.binding.type !== BindingType.constant &&
          !valueBinding.identifier.extra.binding.aliasOf &&
          valueBinding.identifier.extra.binding.section === section &&
          !isReferenceHoisted(valueBinding.path, valueAttrPath.get("value"))
            ? valueBinding.identifier.extra.binding
            : undefined;
        let targetRefBinding: Binding;
        if (aliased) {
          dropNodes(targetExpr);
          tagExtra[kTargetAlias] = aliased;
          targetRefBinding = aliased;
        } else {
          targetRefBinding = tagExtra[kTargetBinding] = createBinding(
            generateUid("portal_target"),
            BindingType.derived,
            section,
            undefined,
            undefined,
            undefined,
            null,
            true,
          );
          setDerivedFrom(targetRefBinding, targetExtra);
          addSetupExpr(section, targetExpr);
        }
        const bodyTargetExtra = (tagExtra[kBodyTargetExtra] = {});
        addRead(
          bodyTargetExtra as any,
          {},
          bodyTargetExtra,
          targetRefBinding,
          section,
          undefined,
        );
        const mergedTag = mergeReferences(section, node, dynamicSharedNodes);
        addRead(mergedTag, {}, mergedTag, targetRefBinding, section, undefined);
      } else {
        dynamicSharedNodes.unshift(targetExpr);
        mergeReferences(section, node, dynamicSharedNodes);
      }
      if (hasAttrs || hasEvents) {
        tagExtra[kTargetSlot] = portalSlotCounter.next(section.name);
        updateExprs = push(updateExprs, tagExtra);
      }
    } else if (!isFastTarget && (hasAttrs || hasEvents)) {
      tagExtra[kTargetSlot] = portalSlotCounter.next(section.name);
    }

    if (hasAttrs || (!staticTarget && hasEvents)) {
      const resumeBinding = (tagExtra[kResumeBinding] = createBinding(
        "#portal_resume",
        BindingType.dom,
        section,
      ));
      if (updateExprs) {
        addReasonExprs(ensureSlot(resumeBinding), updateExprs);
      }
    }

    if (hasAttrs || hasBody) {
      getProgram().node.extra.hasUnmountCleanup = true;
    }

    if (hasEvents) {
      section.hasEffectCleanup = true;
      getProgram().node.extra.isInteractive = true;
    }

    if (hasBody) {
      const nodeBinding = (tagExtra.nodeBinding = createBinding(
        "#portal",
        BindingType.dom,
        section,
      ));
      const bodySection = ensureBodySection(tagBody)!;
      initBranchSection(bodySection, targetExtra, {
        kind: "portal",
        tag: tagExtra,
      });
      if (!staticTarget) {
        addReasonExprs(
          ensureSlot(nodeBinding),
          tagExtra[kBodyTargetExtra] || tagExtra,
        );
      }
    }

    if (hasAttrs || hasBody || hasEvents) {
      addSetupWork(section);
    }
  },

  translate: translateByTarget({
    html: {
      enter(tag) {
        writer.flushBefore(tag);
      },
      exit(tag) {
        const { node } = tag;
        const section = getSection(tag);
        const tagExtra = node.extra!;
        const staticTarget = tagExtra[kStaticTarget];
        const hasBody = tagExtra[kHasBody];
        const hasAttrs = tagExtra[kHasAttrs];
        const hasStaticAttrs = tagExtra[kHasStaticAttrs];
        const hasEvents = tagExtra[kHasEvents];
        const maskSlots = tagExtra[kMaskSlots]!;
        const valueAttr = (node.attributes as t.MarkoAttribute[]).find(
          isValueAttr,
        )!;
        const { staticAttrs, decomposed, opaque, events } =
          collectPortalEntries(tag, valueAttr, maskSlots);

        const statements: t.Statement[] = [];
        let targetRef: t.Expression;
        if (staticTarget) {
          targetRef = t.stringLiteral(staticTarget);
        } else {
          const targetBinding = tagExtra[kTargetBinding];
          const targetId = targetBinding
            ? t.identifier(targetBinding.name)
            : generateUidIdentifier("portal_target");
          statements.push(
            t.variableDeclaration("const", [
              t.variableDeclarator(targetId, valueAttr.value),
            ]),
          );
          targetRef = targetId;
        }

        if (hasEvents) {
          for (const ev of events) {
            addHTMLEffectCall(section, ev.attrExtra);
          }
        }

        for (const st of staticAttrs) {
          statements.push(
            t.expressionStatement(
              st.kind === "attr"
                ? callRuntime(
                    "_portal_attr",
                    t.cloneNode(targetRef, true),
                    t.stringLiteral(st.key),
                    st.value!,
                  )
                : callRuntime(
                    st.kind === "class" ? "_portal_class" : "_portal_style",
                    t.cloneNode(targetRef, true),
                    t.stringLiteral(st.key),
                  ),
            ),
          );
        }

        const maskIds = new Map<number, t.Identifier>();
        const maskExprs = new Map<number, t.Expression>();
        for (const item of decomposed) {
          const call =
            item.kind === "class"
              ? callRuntime(
                  "_portal_class_item",
                  t.cloneNode(targetRef, true),
                  t.stringLiteral(item.key),
                  item.value,
                )
              : item.kind === "style"
                ? callRuntime(
                    "_portal_style_item",
                    t.cloneNode(targetRef, true),
                    t.stringLiteral(item.key),
                    item.value,
                  )
                : callRuntime(
                    "_portal_attr",
                    t.cloneNode(targetRef, true),
                    t.stringLiteral(item.key),
                    item.value,
                  );
          const bitExpr =
            item.bit === 1
              ? call
              : t.binaryExpression(
                  "<<",
                  call,
                  t.numericLiteral(Math.log2(item.bit)),
                );
          const prev = maskExprs.get(item.maskSlot);
          maskExprs.set(
            item.maskSlot,
            prev ? t.binaryExpression("|", prev, bitExpr) : bitExpr,
          );
        }
        for (const [slot, expr] of maskExprs) {
          const id = generateUidIdentifier("portal_mask");
          maskIds.set(slot, id);
          statements.push(
            t.variableDeclaration("const", [t.variableDeclarator(id, expr)]),
          );
        }

        const opaqueIds = new Map<number, t.Identifier>();
        for (const op of opaque) {
          const id = generateUidIdentifier(`portal_${op.kind}`);
          opaqueIds.set(op.slot, id);
          statements.push(
            t.variableDeclaration("const", [
              t.variableDeclarator(
                id,
                callRuntime(
                  op.kind === "class" ? "_portal_class" : "_portal_style",
                  t.cloneNode(targetRef, true),
                  op.value,
                ),
              ),
            ]),
          );
        }

        const removable = canUnmount(section);
        const resumeBinding = tagExtra[kResumeBinding];
        const updateReason = resumeBinding && getWriteReason(resumeBinding);
        if (
          resumeBinding &&
          (removable || updateReason || (!staticTarget && hasEvents))
        ) {
          const portalPrefix = getAccessorPrefix().Portal;
          const scopeProps: t.ObjectProperty[] = [];
          const workTerms: t.Expression[] = [];

          if (!staticTarget && tagExtra[kTargetSlot] !== undefined) {
            scopeProps.push(
              t.objectProperty(
                t.stringLiteral(portalPrefix + tagExtra[kTargetSlot]),
                t.cloneNode(targetRef, true),
              ),
            );
          }

          for (const [slot, id] of maskIds) {
            scopeProps.push(
              t.objectProperty(t.stringLiteral(portalPrefix + slot), id),
            );
            workTerms.push(t.cloneNode(id));
          }

          for (const op of opaque) {
            const id = opaqueIds.get(op.slot)!;
            scopeProps.push(
              t.objectProperty(t.stringLiteral(portalPrefix + op.slot), id),
            );
            workTerms.push(t.cloneNode(id));
          }

          const hasWorkExpr =
            hasStaticAttrs || (!staticTarget && hasEvents)
              ? t.numericLiteral(1)
              : workTerms.reduce((acc, cur) =>
                  t.logicalExpression("||", acc, cur),
                );

          const updateGuard =
            !staticTarget && hasEvents
              ? t.numericLiteral(1)
              : updateReason
                ? getWriteGuard(section, updateReason, false)
                : undefined;

          const registryArg =
            removable && hasAttrs
              ? t.stringLiteral(
                  getResumeRegistryId(section, resumeBinding, "portal"),
                )
              : t.numericLiteral(0);

          statements.push(
            t.expressionStatement(
              callRuntime(
                "_portal_resume",
                ...trimEmptyArgs([
                  getScopeIdIdentifier(section),
                  registryArg,
                  hasWorkExpr,
                  scopeProps.length
                    ? t.objectExpression(scopeProps)
                    : undefined,
                  updateGuard,
                ]),
              ),
            ),
          );
        }

        if (
          hasEvents &&
          !hasAttrs &&
          !hasBody &&
          staticTarget &&
          !getProgram().node.extra.page
        ) {
          statements.push(t.expressionStatement(callRuntime("_portal_anchor")));
        }
        if (hasBody) {
          writeHTMLResumeStatements(tag);
          const nodeBinding = tagExtra.nodeBinding!;
          const bodyDynamicReason = !staticTarget
            ? getWriteReason(nodeBinding)
            : undefined;
          const bodyDynamicGuard = bodyDynamicReason
            ? getWriteGuard(section, bodyDynamicReason, false)
            : undefined;
          statements.push(
            t.expressionStatement(
              callRuntime(
                "_portal_body",
                t.cloneNode(targetRef, true),
                t.arrowFunctionExpression(
                  [],
                  toOnlyExpressionOrBlock(node.body.body),
                ),
                (removable || bodyDynamicGuard) &&
                  getScopeIdIdentifier(section),
                (removable || bodyDynamicGuard) &&
                  getScopeAccessorLiteral(nodeBinding),
                bodyDynamicGuard,
              ),
            ),
          );
        }

        replaceWithStatements(tag, statements);
      },
    },
    dom: {
      exit(tag) {
        const { node } = tag;
        const section = getSection(tag);
        const tagExtra = node.extra!;
        const staticTarget = tagExtra[kStaticTarget];
        const hasBody = tagExtra[kHasBody];
        const hasAttrs = tagExtra[kHasAttrs];
        const hasEvents = tagExtra[kHasEvents];
        const maskSlots = tagExtra[kMaskSlots]!;
        const targetSlot = tagExtra[kTargetSlot];
        const valueAttr = (node.attributes as t.MarkoAttribute[]).find(
          isValueAttr,
        )!;
        const targetExpr = valueAttr.value;
        const { staticAttrs, decomposed, opaque, events } =
          collectPortalEntries(tag, valueAttr, maskSlots);
        const fastTarget = getFastTargetExpr(staticTarget);

        const removable = canUnmount(section);
        let bodySignal: ReturnType<typeof getSignal> | undefined;
        let moveBody: t.CallExpression | undefined;
        if (hasBody) {
          const nodeBinding = tagExtra.nodeBinding!;
          const bodySection = getSectionForBody(tag.get("body"))!;
          bodySignal = getSignal(section, nodeBinding, "portal");
          bodySignal.build = () => {
            if (removable || getWriteReason(nodeBinding))
              importRuntimeFeature("portal");
            const [template, walks, setup] =
              branchRendererArgs.get(bodySection);
            return callRuntime(
              "_portal",
              ...trimEmptyArgs([template, walks, setup]),
            );
          };
          if (!staticTarget) {
            const accessor = getPrefixedScopeAccessor(
              nodeBinding,
              getAccessorPrefix().BranchScopes,
            );
            addStatement(
              "render",
              section,
              undefined,
              t.assignmentExpression(
                "=",
                toMemberExpression(scopeIdentifier, accessor),
                bodySignal.identifier,
              ),
              true,
            );
            moveBody = callRuntime(
              "_portal_move",
              scopeIdentifier,
              t.stringLiteral(accessor),
              t.identifier("el"),
            );
          }
        }

        let cleanupFnId: t.Identifier | undefined;
        let detachFnId: t.Identifier | undefined;

        if (hasAttrs) {
          const buildMaskCleanupStmts = (
            elId: t.Expression,
            resetMask: boolean,
          ) => {
            const stmts: t.Statement[] = [];
            for (const st of staticAttrs) {
              stmts.push(buildStaticRemoveStmt(elId, st));
            }
            for (const slot of maskSlots) {
              const itemsInSlot = decomposed.filter((d) => d.maskSlot === slot);
              if (!resetMask && itemsInSlot.length === 1) {
                stmts.push(
                  t.ifStatement(
                    t.binaryExpression(
                      "&",
                      portalSlotMember(scopeIdentifier, slot),
                      t.numericLiteral(itemsInSlot[0].bit),
                    ),
                    buildDecomposedRemoveStmt(elId, itemsInSlot[0]),
                  ),
                );
              } else {
                const maskId = generateUidIdentifier("mask");
                const body: t.Statement[] = [];
                for (const item of itemsInSlot) {
                  body.push(
                    t.ifStatement(
                      t.binaryExpression(
                        "&",
                        maskId,
                        t.numericLiteral(item.bit),
                      ),
                      buildDecomposedRemoveStmt(elId, item),
                    ),
                  );
                }
                if (resetMask) {
                  body.push(
                    t.expressionStatement(
                      t.assignmentExpression(
                        "=",
                        portalSlotMember(scopeIdentifier, slot),
                        t.numericLiteral(0),
                      ),
                    ),
                  );
                }
                stmts.push(
                  t.variableDeclaration("const", [
                    t.variableDeclarator(
                      maskId,
                      portalSlotMember(scopeIdentifier, slot),
                    ),
                  ]),
                  t.ifStatement(maskId, t.blockStatement(body)),
                );
              }
            }
            return stmts;
          };

          cleanupFnId = generateUidIdentifier("portal_cleanup");
          const elParam = t.identifier("el");

          if (!staticTarget) {
            if (staticAttrs.length || decomposed.length) {
              detachFnId = generateUidIdentifier("portal_detach");
              getProgram().node.body.push(
                t.functionDeclaration(
                  detachFnId,
                  [scopeIdentifier, elParam],
                  t.blockStatement(buildMaskCleanupStmts(elParam, true)),
                ),
              );
            }
            const cleanupBody: t.Statement[] = [
              t.variableDeclaration("const", [
                t.variableDeclarator(
                  elParam,
                  callRuntime(
                    "_portal_resolve",
                    portalSlotMember(scopeIdentifier, targetSlot!),
                  ),
                ),
              ]),
            ];
            const inner: t.Statement[] = [];
            if (detachFnId) {
              inner.push(
                t.expressionStatement(
                  t.callExpression(detachFnId, [scopeIdentifier, elParam]),
                ),
              );
            }
            for (const op of opaque) {
              inner.push(
                t.expressionStatement(
                  callRuntime(
                    op.kind === "class"
                      ? "_portal_class_cleanup"
                      : "_portal_style_cleanup",
                    scopeIdentifier,
                    t.numericLiteral(op.slot),
                    elParam,
                  ),
                ),
              );
            }
            cleanupBody.push(t.ifStatement(elParam, t.blockStatement(inner)));
            getProgram().node.body.push(
              t.functionDeclaration(
                cleanupFnId,
                [scopeIdentifier],
                t.blockStatement(cleanupBody),
              ),
            );
          } else {
            const cleanupBody: t.Statement[] = [];
            const targetLookup =
              fastTarget ??
              t.logicalExpression(
                "||",
                portalSlotMember(scopeIdentifier, targetSlot!),
                callRuntime("_portal_query", t.stringLiteral(staticTarget)),
              );
            cleanupBody.push(
              t.variableDeclaration("const", [
                t.variableDeclarator(elParam, t.cloneNode(targetLookup, true)),
              ]),
            );
            const inner = buildMaskCleanupStmts(elParam, false);
            for (const op of opaque) {
              inner.push(
                t.expressionStatement(
                  callRuntime(
                    op.kind === "class"
                      ? "_portal_class_cleanup"
                      : "_portal_style_cleanup",
                    scopeIdentifier,
                    t.numericLiteral(op.slot),
                    elParam,
                  ),
                ),
              );
            }
            if (fastTarget) {
              cleanupBody.push(...inner);
            } else {
              cleanupBody.push(t.ifStatement(elParam, t.blockStatement(inner)));
            }
            getProgram().node.body.push(
              t.functionDeclaration(
                cleanupFnId,
                [scopeIdentifier],
                t.blockStatement(cleanupBody),
              ),
            );
          }

          addStatement(
            "render",
            section,
            undefined,
            callRuntime("_portal_cleanup", scopeIdentifier, cleanupFnId),
            true,
          );

          if (removable) {
            const resumeId = getResumeRegistryId(
              section,
              tagExtra[kResumeBinding]!,
              "portal",
            );
            getProgram().node.body.push(
              t.expressionStatement(
                callRuntime(
                  "_script",
                  t.stringLiteral(resumeId),
                  t.arrowFunctionExpression(
                    [scopeIdentifier],
                    callRuntime(
                      "_portal_cleanup",
                      scopeIdentifier,
                      cleanupFnId,
                    ),
                  ),
                ),
              ),
            );
          }
        }
        if (staticTarget) {
          if (fastTarget) {
            for (const st of staticAttrs) {
              addStatement(
                "render",
                section,
                undefined,
                buildStaticAddStmt(t.cloneNode(fastTarget, true), st),
                true,
              );
            }
            for (const item of decomposed) {
              addStatement(
                "render",
                section,
                item.attrExtra,
                buildDecomposedApplyStmt(t.cloneNode(fastTarget, true), item),
                true,
              );
            }
            for (const op of opaque) {
              addStatement(
                "render",
                section,
                op.attrExtra,
                callRuntime(
                  op.kind === "class" ? "_portal_class" : "_portal_style",
                  scopeIdentifier,
                  t.numericLiteral(op.slot),
                  t.cloneNode(fastTarget, true),
                  op.value,
                ),
                true,
              );
            }
            for (const ev of events) {
              addStatement(
                "effect",
                section,
                ev.attrExtra,
                callRuntime(
                  "_portal_on",
                  scopeIdentifier,
                  t.numericLiteral(ev.slot),
                  t.cloneNode(fastTarget, true),
                  t.stringLiteral(ev.type),
                  ev.value,
                ),
              );
            }
            if (bodySignal) {
              addValue(
                section,
                undefined,
                bodySignal,
                t.cloneNode(fastTarget, true),
              );
            }
          } else {
            const elParam = t.identifier("el");
            const cacheSlotArg =
              targetSlot !== undefined
                ? t.numericLiteral(targetSlot)
                : undefined;
            const setupInWith: t.Statement[] = [];
            for (const st of staticAttrs) {
              setupInWith.push(buildStaticAddStmt(elParam, st));
            }
            if (bodySignal) {
              setupInWith.push(
                t.expressionStatement(
                  t.callExpression(bodySignal.identifier, [
                    scopeIdentifier,
                    elParam,
                  ]),
                ),
              );
            }
            if (setupInWith.length) {
              addStatement(
                "render",
                section,
                undefined,
                callRuntime(
                  "_portal_with",
                  scopeIdentifier,
                  t.stringLiteral(staticTarget),
                  t.arrowFunctionExpression(
                    [elParam],
                    toOnlyExpressionOrBlock(setupInWith),
                  ),
                  cacheSlotArg,
                ),
                true,
              );
            }
            for (const item of decomposed) {
              addStatement(
                "render",
                section,
                item.attrExtra,
                callRuntime(
                  "_portal_with",
                  scopeIdentifier,
                  t.stringLiteral(staticTarget),
                  t.arrowFunctionExpression(
                    [elParam],
                    buildDecomposedApplyExpr(elParam, item),
                  ),
                  cacheSlotArg,
                ),
                true,
              );
            }
            for (const op of opaque) {
              addStatement(
                "render",
                section,
                op.attrExtra,
                callRuntime(
                  "_portal_with",
                  scopeIdentifier,
                  t.stringLiteral(staticTarget),
                  t.arrowFunctionExpression(
                    [elParam],
                    callRuntime(
                      op.kind === "class" ? "_portal_class" : "_portal_style",
                      scopeIdentifier,
                      t.numericLiteral(op.slot),
                      elParam,
                      op.value,
                    ),
                  ),
                  cacheSlotArg,
                ),
                true,
              );
            }
            for (const ev of events) {
              addStatement(
                "effect",
                section,
                ev.attrExtra,
                callRuntime(
                  "_portal_with",
                  scopeIdentifier,
                  t.stringLiteral(staticTarget),
                  t.arrowFunctionExpression(
                    [elParam],
                    callRuntime(
                      "_portal_on",
                      scopeIdentifier,
                      t.numericLiteral(ev.slot),
                      elParam,
                      t.stringLiteral(ev.type),
                      ev.value,
                    ),
                  ),
                  cacheSlotArg,
                ),
              );
            }
          }
        } else {
          const elParam = t.identifier("el");
          const targetBinding = tagExtra[kTargetBinding];
          const targetRefBinding = targetBinding || tagExtra[kTargetAlias];
          const bodyTargetExtra = tagExtra[kBodyTargetExtra];
          const renderBody: t.Statement[] = [];
          let prevId: t.Identifier | undefined;

          if (targetBinding) {
            const targetSignal = initValue(targetBinding);
            addValue(
              section,
              targetExpr.extra,
              targetSignal,
              t.cloneNode(targetExpr, true),
            );
          }

          if (targetRefBinding && moveBody && bodyTargetExtra) {
            addStatement(
              "render",
              section,
              bodyTargetExtra,
              callRuntime(
                "_portal_with",
                scopeIdentifier,
                createScopeReadExpression(targetRefBinding),
                t.arrowFunctionExpression([elParam], moveBody),
              ),
              true,
            );
          }

          if (hasAttrs || hasEvents) {
            prevId = generateUidIdentifier("prev");
            renderBody.push(
              t.variableDeclaration("const", [
                t.variableDeclarator(
                  prevId,
                  callRuntime(
                    "_portal_resolve",
                    portalSlotMember(scopeIdentifier, targetSlot!),
                  ),
                ),
              ]),
            );
            const swapBody: t.Statement[] = [];
            if (detachFnId) {
              swapBody.push(
                t.ifStatement(
                  prevId,
                  t.expressionStatement(
                    t.callExpression(detachFnId, [scopeIdentifier, prevId]),
                  ),
                ),
              );
            }
            swapBody.push(
              t.expressionStatement(
                t.assignmentExpression(
                  "=",
                  portalSlotMember(scopeIdentifier, targetSlot!),
                  elParam,
                ),
              ),
            );
            for (const st of staticAttrs) {
              swapBody.push(buildStaticAddStmt(elParam, st));
            }
            for (const ev of events) {
              swapBody.push(
                t.expressionStatement(
                  callRuntime(
                    "_portal_on_move",
                    scopeIdentifier,
                    t.numericLiteral(ev.slot),
                    elParam,
                  ),
                ),
              );
            }
            renderBody.push(
              t.ifStatement(
                t.binaryExpression("!==", prevId, elParam),
                t.blockStatement(swapBody),
              ),
            );
            for (const item of decomposed) {
              renderBody.push(buildDecomposedApplyStmt(elParam, item));
            }
            for (const op of opaque) {
              renderBody.push(
                t.expressionStatement(
                  callRuntime(
                    op.kind === "class" ? "_portal_class" : "_portal_style",
                    scopeIdentifier,
                    t.numericLiteral(op.slot),
                    elParam,
                    op.value,
                    prevId,
                  ),
                ),
              );
            }
          }

          if (moveBody && !targetRefBinding) {
            renderBody.push(t.expressionStatement(moveBody));
          }

          if (renderBody.length) {
            addStatement(
              "render",
              section,
              tagExtra,
              callRuntime(
                "_portal_with",
                scopeIdentifier,
                targetRefBinding
                  ? createScopeReadExpression(targetRefBinding)
                  : t.cloneNode(targetExpr, true),
                t.arrowFunctionExpression(
                  [elParam],
                  toOnlyExpressionOrBlock(renderBody),
                ),
              ),
              true,
            );
          }

          for (const ev of events) {
            addStatement(
              "effect",
              section,
              ev.attrExtra,
              callRuntime(
                "_portal_on",
                scopeIdentifier,
                t.numericLiteral(ev.slot),
                callRuntime(
                  "_portal_resolve",
                  portalSlotMember(scopeIdentifier, targetSlot!),
                ),
                t.stringLiteral(ev.type),
                ev.value,
              ),
            );
          }
        }

        replaceWithStatements(tag);
      },
    },
  }),
  types: runtimeInfo.name + "/tags/portal.d.marko",
} as Tag;

function buildStaticAddStmt(el: t.Expression, st: StaticAttrEntry) {
  if (st.kind === "class") {
    return t.expressionStatement(
      callDebugRuntime(
        "_debug_portal_class_add",
        el,
        t.stringLiteral(st.key),
      ) ||
        callRuntime(
          "_attr_class_names",
          el,
          t.stringLiteral(st.key),
          t.numericLiteral(1),
        ),
    );
  }
  if (st.kind === "style") {
    return t.expressionStatement(
      callRuntime("_portal_style_add", el, t.stringLiteral(st.key)),
    );
  }
  return t.expressionStatement(
    callDebugRuntime(
      "_debug_portal_attr_add",
      el,
      t.stringLiteral(st.key),
      st.value!,
    ) || callRuntime("_attr", el, t.stringLiteral(st.key), st.value!),
  );
}

function buildStaticRemoveStmt(el: t.Expression, st: StaticAttrEntry) {
  if (st.kind === "class") {
    return t.expressionStatement(
      /\s/.test(st.key)
        ? callRuntime(
            "_attr_class_names",
            el,
            t.stringLiteral(st.key),
            t.numericLiteral(0),
          )
        : t.callExpression(
            t.memberExpression(
              t.memberExpression(el, t.identifier("classList")),
              t.identifier("remove"),
            ),
            [t.stringLiteral(st.key)],
          ),
    );
  }
  if (st.kind === "style") {
    return t.expressionStatement(
      callRuntime("_portal_style_remove", el, t.stringLiteral(st.key)),
    );
  }
  return t.expressionStatement(
    t.callExpression(t.memberExpression(el, t.identifier("removeAttribute")), [
      t.stringLiteral(st.key),
    ]),
  );
}

function buildDecomposedApplyExpr(el: t.Expression, item: DecomposedItem) {
  return callRuntime(
    item.kind === "class"
      ? "_portal_class_item"
      : item.kind === "style"
        ? "_portal_style_item"
        : "_portal_attr",
    scopeIdentifier,
    t.numericLiteral(item.maskSlot),
    t.numericLiteral(item.bit),
    el,
    t.stringLiteral(item.key),
    item.value,
  );
}

function buildDecomposedApplyStmt(el: t.Expression, item: DecomposedItem) {
  return t.expressionStatement(buildDecomposedApplyExpr(el, item));
}

function buildDecomposedRemoveStmt(el: t.Expression, item: DecomposedItem) {
  if (item.kind === "class") {
    return t.expressionStatement(
      /\s/.test(item.key)
        ? callRuntime(
            "_attr_class_names",
            el,
            t.stringLiteral(item.key),
            t.numericLiteral(0),
          )
        : t.callExpression(
            t.memberExpression(
              t.memberExpression(el, t.identifier("classList")),
              t.identifier("remove"),
            ),
            [t.stringLiteral(item.key)],
          ),
    );
  }
  if (item.kind === "style") {
    return t.expressionStatement(
      t.callExpression(
        t.memberExpression(
          t.memberExpression(el, t.identifier("style")),
          t.identifier("removeProperty"),
        ),
        [t.stringLiteral(item.key)],
      ),
    );
  }
  return t.expressionStatement(
    t.callExpression(t.memberExpression(el, t.identifier("removeAttribute")), [
      t.stringLiteral(item.key),
    ]),
  );
}

function assertNotInsideShow(tag: t.NodePath<t.MarkoTag>) {
  let cur: t.NodePath | null = tag.parentPath;
  while (cur) {
    if (cur.isMarkoTag() && isCoreTagName(cur, "show")) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `A ${coreTagLink(tag)} with body content cannot be placed inside [\`<show>\`](https://markojs.com/docs/reference/core-tag#show). Use [\`<if>\`](https://markojs.com/docs/reference/core-tag#if) instead.`,
        );
    }
    cur = cur.parentPath;
  }
}
