import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoAttributeTags,
  assertNoParams,
  assertNoVar,
  getProgram,
  type Tag,
} from "@marko/compiler/babel-utils";

import { getEventType, isEventHandler } from "../../common/helpers";
import {
  assertNoSpreadAttrs,
  buildDuplicateAttrError,
  coreTagLink,
  isValueAttr,
} from "../util/assert";
import { type Binding, BindingType, createBinding } from "../util/bindings";
import { initBranchSection } from "../util/branch-tag";
import evaluate, { isConfident } from "../util/evaluate";
import { isCoreTagName } from "../util/is-core-tag";
import { isOptimize } from "../util/marko-config";
import { addReasonExprs } from "../util/reasons";
import { mergeReferences } from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import { callRuntime, importRuntimeFeature } from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import { getScopeAccessorLiteral } from "../util/scope-accessor";
import { scopeIdentifier } from "../util/scope-read";
import {
  branchRendererArgs,
  type ControlFlowTagExtra,
  ensureBodySection,
  ensureSection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
} from "../util/sections";
import { addSetupWork } from "../util/setup-work";
import {
  addHTMLEffectCall,
  addStatement,
  addValue,
  getResumeRegistryId,
  getSignal,
  replaceEffectNode,
  trimEmptyArgs,
  writeHTMLResumeStatements,
} from "../util/signals";
import { ensureSlot } from "../util/slots";
import { createOutputSectionCounter } from "../util/state";
import { isControllableAttr } from "../util/tag-facts";
import { toOnlyExpressionOrBlock } from "../util/to-only-or-block";
import { traverseReplace } from "../util/traverse";
import { translateByTarget } from "../util/visitors";
import * as writer from "../util/writer";
import {
  getDelimitedAttrItems,
  getDelimitedAttrMeta,
  isLiteralPart,
  toDelimitedPartExpression,
} from "../visitors/tag/native-tag";

const kStaticTarget = Symbol("<portal> static target");
const kHasBody = Symbol("<portal> has body");
const kResumeBinding = Symbol("<portal> resume cleanup binding");
const portalSlotCounter = createOutputSectionCounter();

declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kStaticTarget]?: string;
    [kHasBody]?: boolean;
    [kResumeBinding]?: Binding;
  }
}

const SIMPLE_ID_REG = /^#[a-zA-Z0-9_-]+$/;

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
    let valueAttr: t.MarkoAttribute | undefined;
    let hasEvents = false;
    let hasAttrs = false;

    for (const attr of node.attributes) {
      if (attr.type !== "MarkoAttribute") continue;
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
      } else if (
        isControllableAttr(attr.name) &&
        attr.name.endsWith("Change")
      ) {
        throw tag.hub.buildError(
          attr,
          `The ${coreTagLink(tag)} does not support controllable attribute \`${attr.name}\`.`,
        );
      } else if (isEventHandler(attr.name)) {
        hasEvents = true;
      } else {
        hasAttrs = true;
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

    if (!staticTarget) {
      // Dynamic target is shared across attrs and body: merge all non-event
      // attr expressions + target into `tagExtra` once so every read stays live.
      const sharedNodes: t.Node[] = [targetExpr];
      for (let i = 0; i < node.attributes.length; i++) {
        const attr = node.attributes[i];
        if (attr.type !== "MarkoAttribute" || attr === valueAttr) continue;
        if (isEventHandler(attr.name)) {
          const attrExtra = mergeReferences(section, attr, [attr.value]);
          attrExtra.isEffect = true;
          attrExtra.consumed = true;
        } else {
          sharedNodes.push(attr.value);
        }
        addSetupWork(section);
      }
      mergeReferences(section, node, sharedNodes);
      // Dynamic target needs resume seeding at root too so switching targets
      // removes attrs from the initial SSR target.
      if (hasAttrs) {
        tagExtra.isEffect = true;
      }
    } else {
      for (let i = 0; i < node.attributes.length; i++) {
        const attr = node.attributes[i];
        if (attr.type !== "MarkoAttribute" || attr === valueAttr) continue;

        if (isEventHandler(attr.name)) {
          const attrExtra = mergeReferences(section, attr, [attr.value]);
          attrExtra.isEffect = true;
          attrExtra.consumed = true;
          addSetupWork(section);
        } else if (attr.name === "class" || attr.name === "style") {
          const meta = getDelimitedAttrMeta(tag, attr.name, attr.value);
          const items = getDelimitedAttrItems(attr.name, meta);
          if (!items) {
            mergeReferences(section, attr, [attr.value]);
          }
          addSetupWork(section);
        } else {
          mergeReferences(section, attr, [attr.value]);
          addSetupWork(section);
        }
      }
    }

    if (hasAttrs) {
      tagExtra[kResumeBinding] = createBinding(
        "#portal_resume",
        BindingType.dom,
        section,
      );
    }

    if (hasAttrs || hasBody) {
      getProgram().node.extra.hasPortal = true;
    }

    if (hasEvents) {
      section.hasAbortSignal = true;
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
        addReasonExprs(ensureSlot(nodeBinding), tagExtra);
      }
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
        const valueAttr = node.attributes.find(
          (a) => a.type === "MarkoAttribute" && isValueAttr(a),
        ) as t.MarkoAttribute;
        const targetExpr = staticTarget
          ? t.stringLiteral(staticTarget)
          : valueAttr.value;

        const statements: t.Statement[] = [];
        let hasAttrs = false;

        for (let i = 0; i < node.attributes.length; i++) {
          const attr = node.attributes[i];
          if (attr.type !== "MarkoAttribute" || attr === valueAttr) continue;

          if (isEventHandler(attr.name)) {
            addHTMLEffectCall(section, attr.extra);
          } else if (attr.name === "class") {
            hasAttrs = true;
            statements.push(
              t.expressionStatement(
                callRuntime(
                  "_portal_class",
                  t.cloneNode(targetExpr, true),
                  attr.value,
                ),
              ),
            );
          } else if (attr.name === "style") {
            hasAttrs = true;
            statements.push(
              t.expressionStatement(
                callRuntime(
                  "_portal_style",
                  t.cloneNode(targetExpr, true),
                  attr.value,
                ),
              ),
            );
          } else {
            hasAttrs = true;
            statements.push(
              t.expressionStatement(
                callRuntime(
                  "_portal_attr",
                  t.cloneNode(targetExpr, true),
                  t.stringLiteral(attr.name),
                  attr.value,
                ),
              ),
            );
          }
        }

        if (hasAttrs && tagExtra[kResumeBinding]) {
          const resumeId = getResumeRegistryId(
            section,
            tagExtra[kResumeBinding],
            "portal",
          );
          statements.push(
            t.expressionStatement(
              callRuntime(
                "_portal_resume",
                getScopeIdIdentifier(section),
                t.stringLiteral(resumeId),
                !staticTarget ? t.numericLiteral(1) : undefined,
              ),
            ),
          );
        }

        if (hasBody) {
          writeHTMLResumeStatements(tag);
          const nodeBinding = tagExtra.nodeBinding!;
          statements.push(
            t.expressionStatement(
              callRuntime(
                "_portal_body",
                t.cloneNode(targetExpr, true),
                t.arrowFunctionExpression(
                  [],
                  toOnlyExpressionOrBlock(node.body.body),
                ),
                getScopeIdIdentifier(section),
                getScopeAccessorLiteral(nodeBinding),
                !staticTarget ? t.numericLiteral(1) : undefined,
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
        const valueAttr = node.attributes.find(
          (a) => a.type === "MarkoAttribute" && isValueAttr(a),
        ) as t.MarkoAttribute;
        const targetExpr = valueAttr.value;

        const elExpr = () =>
          buildDOMTargetExpr(staticTarget, targetExpr, !!hasBody);

        const resumeStatements: t.Statement[] = [];

        for (let i = 0; i < node.attributes.length; i++) {
          const attr = node.attributes[i];
          if (attr.type !== "MarkoAttribute" || attr === valueAttr) continue;

          if (isEventHandler(attr.name)) {
            const slotIdx = t.numericLiteral(portalSlotCounter.next(section));
            const eventType = getEventType(attr.name);
            addStatement(
              "effect",
              section,
              attr.extra,
              t.expressionStatement(
                callRuntime(
                  "_portal_on",
                  scopeIdentifier,
                  slotIdx,
                  elExpr(),
                  t.stringLiteral(eventType),
                  attr.value,
                ),
              ),
            );
          } else if (attr.name === "class") {
            const meta = getDelimitedAttrMeta(tag, "class", attr.value);
            const items = getDelimitedAttrItems("class", meta);
            if (items) {
              for (const part of meta.staticParts) {
                const slotIdx = t.numericLiteral(
                  portalSlotCounter.next(section),
                );
                const isSingle = isLiteralPart(part) && !/\s/.test(part);
                const partExpr = toDelimitedPartExpression(part);
                addStatement(
                  "render",
                  section,
                  staticTarget ? undefined : tagExtra,
                  t.expressionStatement(
                    callRuntime(
                      isSingle ? "_portal_class_item" : "_portal_class_names",
                      scopeIdentifier,
                      slotIdx,
                      elExpr(),
                      partExpr,
                      t.numericLiteral(1),
                    ),
                  ),
                  true,
                );
                resumeStatements.push(
                  buildResumeSeedStmt(
                    slotIdx,
                    elExpr(),
                    isSingle
                      ? (el) =>
                          t.callExpression(
                            t.memberExpression(
                              t.memberExpression(el, t.identifier("classList")),
                              t.identifier("remove"),
                            ),
                            [t.cloneNode(partExpr, true)],
                          )
                      : (el) =>
                          callRuntime(
                            "_attr_class_names",
                            el,
                            t.cloneNode(partExpr, true),
                            t.numericLiteral(0),
                          ),
                  ),
                );
              }
              for (const item of items) {
                const slotIdx = t.numericLiteral(
                  portalSlotCounter.next(section),
                );
                const isSingle =
                  isLiteralPart(item.key) && !/\s/.test(item.key);
                const keyExpr = toDelimitedPartExpression(item.key);
                addStatement(
                  "render",
                  section,
                  staticTarget ? attr.value.extra : tagExtra,
                  t.expressionStatement(
                    callRuntime(
                      isSingle ? "_portal_class_item" : "_portal_class_names",
                      scopeIdentifier,
                      slotIdx,
                      elExpr(),
                      keyExpr,
                      item.value,
                    ),
                  ),
                  true,
                );
                resumeStatements.push(
                  buildResumeSeedStmt(
                    slotIdx,
                    elExpr(),
                    isSingle
                      ? (el) =>
                          t.callExpression(
                            t.memberExpression(
                              t.memberExpression(el, t.identifier("classList")),
                              t.identifier("remove"),
                            ),
                            [t.cloneNode(keyExpr, true)],
                          )
                      : (el) =>
                          callRuntime(
                            "_attr_class_names",
                            el,
                            t.cloneNode(keyExpr, true),
                            t.numericLiteral(0),
                          ),
                    t.cloneNode(item.value, true),
                  ),
                );
              }
            } else {
              const slotIdx = t.numericLiteral(portalSlotCounter.next(section));
              addStatement(
                "render",
                section,
                staticTarget ? attr.extra : tagExtra,
                t.expressionStatement(
                  callRuntime(
                    "_portal_class",
                    scopeIdentifier,
                    slotIdx,
                    elExpr(),
                    attr.value,
                  ),
                ),
                true,
              );
              resumeStatements.push(
                t.expressionStatement(
                  callRuntime(
                    "_portal_class_resume",
                    scopeIdentifier,
                    slotIdx,
                    elExpr(),
                    t.cloneNode(attr.value, true),
                  ),
                ),
              );
            }
          } else if (attr.name === "style") {
            const meta = getDelimitedAttrMeta(tag, "style", attr.value);
            const items = getDelimitedAttrItems("style", meta);
            if (items) {
              for (const part of meta.staticParts) {
                const slotIdx = t.numericLiteral(
                  portalSlotCounter.next(section),
                );
                const partExpr = toDelimitedPartExpression(part);
                addStatement(
                  "render",
                  section,
                  staticTarget ? undefined : tagExtra,
                  t.expressionStatement(
                    callRuntime(
                      "_portal_style",
                      scopeIdentifier,
                      slotIdx,
                      elExpr(),
                      partExpr,
                    ),
                  ),
                  true,
                );
                resumeStatements.push(
                  t.expressionStatement(
                    callRuntime(
                      "_portal_style_resume",
                      scopeIdentifier,
                      slotIdx,
                      elExpr(),
                      t.cloneNode(partExpr, true),
                    ),
                  ),
                );
              }
              for (const item of items) {
                const slotIdx = t.numericLiteral(
                  portalSlotCounter.next(section),
                );
                const keyExpr = toDelimitedPartExpression(item.key);
                addStatement(
                  "render",
                  section,
                  staticTarget ? attr.value.extra : tagExtra,
                  t.expressionStatement(
                    callRuntime(
                      "_portal_style_item",
                      scopeIdentifier,
                      slotIdx,
                      elExpr(),
                      keyExpr,
                      item.value,
                    ),
                  ),
                  true,
                );
                resumeStatements.push(
                  buildResumeSeedStmt(
                    slotIdx,
                    elExpr(),
                    (el) =>
                      t.callExpression(
                        t.memberExpression(
                          t.memberExpression(el, t.identifier("style")),
                          t.identifier("removeProperty"),
                        ),
                        [t.cloneNode(keyExpr, true)],
                      ),
                    t.cloneNode(item.value, true),
                  ),
                );
              }
            } else {
              const slotIdx = t.numericLiteral(portalSlotCounter.next(section));
              addStatement(
                "render",
                section,
                staticTarget ? attr.extra : tagExtra,
                t.expressionStatement(
                  callRuntime(
                    "_portal_style",
                    scopeIdentifier,
                    slotIdx,
                    elExpr(),
                    attr.value,
                  ),
                ),
                true,
              );
              resumeStatements.push(
                t.expressionStatement(
                  callRuntime(
                    "_portal_style_resume",
                    scopeIdentifier,
                    slotIdx,
                    elExpr(),
                    t.cloneNode(attr.value, true),
                  ),
                ),
              );
            }
          } else {
            const slotIdx = t.numericLiteral(portalSlotCounter.next(section));
            addStatement(
              "render",
              section,
              staticTarget ? attr.extra : tagExtra,
              t.expressionStatement(
                callRuntime(
                  "_portal_attr",
                  scopeIdentifier,
                  slotIdx,
                  elExpr(),
                  t.stringLiteral(attr.name),
                  attr.value,
                ),
              ),
              true,
            );
            resumeStatements.push(
              buildResumeSeedStmt(
                slotIdx,
                elExpr(),
                (el) =>
                  t.callExpression(
                    t.memberExpression(el, t.identifier("removeAttribute")),
                    [t.stringLiteral(attr.name)],
                  ),
                t.cloneNode(attr.value, true),
              ),
            );
          }
        }

        if (resumeStatements.length && tagExtra[kResumeBinding]) {
          const resumeId = getResumeRegistryId(
            section,
            tagExtra[kResumeBinding],
            "portal",
          );
          const resumeFn = t.arrowFunctionExpression(
            [scopeIdentifier],
            t.blockStatement(resumeStatements),
          );
          traverseReplace(resumeFn, "body", replaceEffectNode);
          getProgram().node.body.push(
            t.expressionStatement(
              callRuntime("_script", t.stringLiteral(resumeId), resumeFn),
            ),
          );
        }

        if (hasBody) {
          const nodeBinding = tagExtra.nodeBinding!;
          const bodySection = getSectionForBody(tag.get("body"))!;
          const signal = getSignal(section, nodeBinding, "portal");
          signal.build = () => {
            importRuntimeFeature("portal");
            const [template, walks, setup] =
              branchRendererArgs.get(bodySection);
            return callRuntime(
              "_portal",
              getScopeAccessorLiteral(nodeBinding, true),
              ...trimEmptyArgs([template, walks, setup]),
            );
          };
          addValue(
            section,
            staticTarget ? undefined : tagExtra,
            signal,
            elExpr(),
          );
        }

        replaceWithStatements(tag);
      },
    },
  }),
  types: runtimeInfo.name + "/tags/portal.d.marko",
} as Tag;

function buildDOMTargetExpr(
  staticTarget: string | undefined,
  targetExpr: t.Expression,
  hasBody: boolean,
): t.Expression {
  if (staticTarget && isOptimize()) {
    switch (staticTarget) {
      case "html":
        return t.memberExpression(
          t.identifier("document"),
          t.identifier("documentElement"),
        );
      case "body":
        return t.memberExpression(
          t.identifier("document"),
          t.identifier("body"),
        );
      case "head":
        return t.memberExpression(
          t.identifier("document"),
          t.identifier("head"),
        );
      default:
        if (SIMPLE_ID_REG.test(staticTarget)) {
          return t.callExpression(
            t.memberExpression(
              t.identifier("document"),
              t.identifier("getElementById"),
            ),
            [t.stringLiteral(staticTarget.slice(1))],
          );
        }
    }
  }
  return callRuntime(
    "_portal_el",
    staticTarget
      ? t.stringLiteral(staticTarget)
      : t.cloneNode(targetExpr, true),
    hasBody ? t.numericLiteral(1) : undefined,
  );
}

function buildResumeSeedStmt(
  slotIdx: t.NumericLiteral,
  elExpr: t.Expression,
  removeExpr: (el: t.Expression) => t.Expression,
  condition?: t.Expression,
): t.Statement {
  const elId = t.identifier("e");
  const seedCall = t.expressionStatement(
    callRuntime(
      "_portal_seed",
      scopeIdentifier,
      slotIdx,
      elExpr,
      t.arrowFunctionExpression([elId], removeExpr(elId)),
    ),
  );
  if (condition) {
    return t.ifStatement(condition, seedCall);
  }
  return seedCall;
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
