import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoParams,
  diagnosticWarn,
  getFile,
  getProgram,
  getTagDef,
} from "@marko/compiler/babel-utils";

import {
  assertExclusiveAttrs,
  lowercaseOnAttrReg,
} from "../../../common/errors";
import {
  classNamesReg,
  findRepeatedName,
  getEventType,
  getStyleProperties,
  getWrongAttrSuggestion,
  isEventHandler,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../../../common/helpers";
import {
  _attr,
  _attr_class,
  _attr_style,
  escapeDoubleQuotedAttrValue,
} from "../../../html/attrs";
import * as htmlContent from "../../../html/content";
import { assertNoNativeAttrTags, buildAttrNameError } from "../../util/assert";
import { BindingType, createBinding } from "../../util/bindings";
import { bodyToText, bodyToUncoercedText } from "../../util/body-to-text";
import { isEndTagWrittenByBranch } from "../../util/branch-tag";
import buildStringExpression from "../../util/build-string-expression";
import evaluate, {
  getValueKind,
  isConfident,
  isNoFunction,
} from "../../util/evaluate";
import {
  generateUidIdentifier,
  declareConstBefore,
} from "../../util/generate-uid";
import {
  getAccessorPrefix,
  getAccessorProp,
} from "../../util/get-accessor-enums";
import { getTagName } from "../../util/get-tag-name";
import { isEventOrChangeHandler } from "../../util/is-event-or-change-handler";
import {
  getMarkoOpts,
  isOptimize,
  isOutputHTML,
  isPatch,
} from "../../util/marko-config";
import {
  getModuleRead,
  getStyleImportRead,
  toModuleReadExpression,
} from "../../util/module-read";
import { type Opt, push } from "../../util/optional";
import {
  linkHolePatcher,
  fillsHole,
  onReasonsSettled,
} from "../../util/patch/decisions";
import { nextIdSite } from "../../util/patch/id-sites";
import { patchCreatesOrComposes } from "../../util/patch/refresh";
import {
  buildPatchTextContent,
  getExprRootGroupArgs,
  getPatchHoleGroupArgs,
} from "../../util/patch/writers";
import { addAlwaysReason, addReasonExprs } from "../../util/reasons";
import {
  dropNodes,
  getReferencedBindings,
  mergeReferenceGroup,
  mergeReferences,
  trackDomVarReferences,
  isTagVarUsed,
  getCanonicalExpr,
} from "../../util/references";
import { replaceWithStatements } from "../../util/replace-with-statements";
import {
  absentArg,
  callRuntime,
  importRuntime,
  importRuntimeFeature,
  linkRuntimeFeature,
} from "../../util/runtime";
import {
  getPrefixedScopeAccessor,
  getScopeAccessor,
  getScopeAccessorLiteral,
} from "../../util/scope-accessor";
import {
  createScopeReadExpression,
  scopeIdentifier,
} from "../../util/scope-read";
import {
  ensureSection,
  getScopeIdIdentifier,
  getSection,
  type StructureNode,
} from "../../util/sections";
import { addSetupExpr, addSetupWork } from "../../util/setup-work";
import { getNonceAccessors } from "../../util/shell";
import {
  addHTMLEffectCall,
  addStatement,
  setSectionDebugVar,
  writeSlot,
} from "../../util/signals";
import { ensureSlot, findSlot } from "../../util/slots";
import { createOutputMap } from "../../util/state";
import * as structure from "../../util/structure";
import { controllableElements, getTagFacts } from "../../util/tag-facts";
import analyzeTagNameType, { TagNameType } from "../../util/tag-name-type";
import {
  getLiteralName,
  toMemberExpression,
  toObjectProperty,
  toPropertyName,
} from "../../util/to-property-name";
import { propsToExpression } from "../../util/translate-attrs";
import { type TemplateVisitor, translateByTarget } from "../../util/visitors";
import { getMarkerGuard, getWriteReason } from "../../util/write-guard";
import * as writer from "../../util/writer";

const kNodeOp = Symbol("native tag structure node");
const kNativeAttrs = Symbol("native tag attrs");

const htmlSelectArgs = createOutputMap<
  t.MarkoTag,
  {
    helper: "_attr_select_value" | "_attrs_select_value";
    args: (t.Expression | false)[];
    patchArgs: t.Expression[];
  }
>();

declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kNodeOp]?: StructureNode;
    [kNativeAttrs]?: NativeAttrs;
  }
}

// A native tag's attributes by position, which each output's clone keeps:
// analysis settles what each one is and both outputs write from it.
interface NativeAttrs {
  /** Attributes written on their own, apart from the controllable pair. */
  own: number[] | undefined;
  /** Event handlers the element attaches on its own, in source order. */
  handlers: number[] | undefined;
  /** The `content` attribute rendering in place of a body. */
  content: number | undefined;
  /** Attributes controlling an element state, its change handler second. */
  controllable: Controllable | undefined;
  /** Attributes written as one object with the spreads, in write order. */
  spread: number[] | undefined;
  /** Writes the page's nonce on a `<script>` or `<style>` that sets none itself. */
  injectsNonce: boolean;
  /** With nothing else filling the element, the spread's `content` renders it. */
  spreadContent: boolean;
}

type HandlerAttr = t.MarkoAttribute & { name: `on${string}` };

interface Controllable {
  state: "checked" | "checkedValue" | "value" | "open";
  stateIsAttr: boolean;
  valueMode?: "attribute" | "dynamic";
  attrs: (number | undefined)[];
}

export default {
  analyze: {
    enter(tag) {
      assertNoArgs(tag);
      assertNoParams(tag);
      assertNoNativeAttrTags(tag);

      const { node } = tag;
      if (node.var && !t.isIdentifier(node.var)) {
        throw tag
          .get("var")
          .buildCodeFrameError(
            "Tag variables on [native tags](https://markojs.com/docs/reference/native-tag) cannot be destructured.",
          );
      }

      const tagName = getCanonicalTagName(tag);
      const tagFacts = getTagFacts(tag);
      if (tagFacts.pageElement) {
        getProgram().node.extra.page ??= true;
      }

      if (tagName === "option") {
        assertOptionInSelectWithValue(tag);
      }
      // A form the router submits resets once its patch ends.
      if (tagName === "form" && isPatch()) {
        linkRuntimeFeature("patches/form-reset");
      }

      const isTextOnly = tagFacts.textBody;
      const { attributes } = tag.node;
      const tagSection = ensureSection(tag);
      // One pass over the attributes, last to first so a repeated one's last value
      // wins: classifies them, drops unwritten values, records each value's facts.
      const indexByName: Record<string, number | undefined> =
        Object.create(null);
      const delimitedAttrMetas: {
        class?: DelimitedAttrMeta;
        style?: DelimitedAttrMeta;
      } = {};
      const controllableAttrNames = controllableElements.get(tagName)?.attrs;
      let own: number[] | undefined;
      let handlers: number[] | undefined;
      let content: number | undefined;
      let controllable: Controllable | undefined;
      let spread: number[] | undefined;
      let hasDynamicAttributes = false;
      let hasEventHandlers = false;

      for (let i = attributes.length; i--;) {
        const attr = attributes[i];
        if (t.isMarkoSpreadAttribute(attr)) {
          const valueExtra = (attr.value.extra ??= {});
          valueExtra.isEffect = true;
          valueExtra.retained = true;
          hasEventHandlers = true;
          if (!spread) {
            spread = [];
            controllable = getRelatedControllable(
              tagName,
              attributes,
              indexByName,
            );
            own = addOwnControllableAttrs(
              own,
              controllableAttrNames,
              indexByName,
              controllable,
            );
            if (controllable && !controllable.attrs.every(isDefined)) {
              // The spread may set what an incomplete pair leaves out, so the pair
              // is written with it.
              for (const index of controllable.attrs) {
                if (index !== undefined) spread.push(index);
              }

              controllable = undefined;
            }
          }
          spread.push(i);
        } else if (
          indexByName[attr.name] !== undefined ||
          (attr.name === "content" && tag.node.body.body.length)
        ) {
          // A value nothing writes creates no dead binding, slot, or marker.
          diagnosticWarn(tag, {
            label:
              indexByName[attr.name] === undefined
                ? `The \`content\` attribute on \`<${tagName}>\` is ignored; its body is rendered instead.`
                : `The \`${attr.name}\` attribute is set more than once on \`<${tagName}>\`; only the last value is used.`,
            loc: attr.loc ?? undefined,
          });
          dropNodes(attr.value);
        } else {
          const valueExtra = (attr.value.extra ??= {});
          const isEventHandlerAttr = isEventHandler(attr.name);
          const isChangeHandlerAttr =
            !isEventHandlerAttr && isEventOrChangeHandler(attr.name);
          indexByName[attr.name] = i;
          assertValidNativeAttrName(tag, attr);
          if (isEventHandlerAttr || isChangeHandlerAttr) {
            assertNativeHandlerAttr(tag, attr);
          }
          assertNativeAttrValueType(tag, attr);
          if (attr.name === "style") warnCamelCaseStyleKeys(tag, attr);
          let delimitedAttrMeta: DelimitedAttrMeta | undefined;
          if (attr.name === "class" || attr.name === "style") {
            delimitedAttrMeta = delimitedAttrMetas[attr.name] =
              getDelimitedAttrMeta(tag, attr.name, attr.value);
            assertUniqueDelimitedNames(tag, attr, delimitedAttrMeta);
            if (attr.name === "class") {
              assertToggledClassNames(tag, attr, delimitedAttrMeta);
            }
          }

          if (isEventHandlerAttr) {
            valueExtra.isEffect = true;
            valueExtra.consumed = true;
            // Attached once and only invoked, so reads inside can be lazy.
            valueExtra.invokeOnly = true;
            hasEventHandlers = true;
            addSetupExpr(tagSection, attr.value);
          } else {
            if (isChangeHandlerAttr) {
              valueExtra.retained = true;
              valueExtra.changeHandler = true;
            }
            if (isDynamicAttr(attr.value, delimitedAttrMeta)) {
              hasDynamicAttributes = true;
              addSetupExpr(tagSection, attr.value);
              valueExtra.rendersValue = true;
            } else if (attr.name === "content" && !tagFacts.htmlContentAttr) {
              // Content is rendered by the client whatever its value.
              addSetupExpr(tagSection, attr.value);
            }
          }

          if (spread) {
            spread.push(i);
          } else if (attr.name === "content" && !tagFacts.htmlContentAttr) {
            content = i;
          } else if (isEventHandlerAttr) {
            (handlers ||= []).push(i);
          } else if (!controllableAttrNames?.includes(attr.name)) {
            (own ||= []).push(i);
          }
        }
      }

      own?.reverse();
      if (!spread) {
        controllable = getRelatedControllable(tagName, attributes, indexByName);
        // A pair nothing can update writes as plain attributes.
        if (
          controllable &&
          controllable.stateIsAttr &&
          controllable.attrs[1] === undefined &&
          isConfident(
            evaluate(attributes[controllable.attrs.find(isDefined)!].value),
          )
        ) {
          controllable = undefined;
        }
        own = addOwnControllableAttrs(
          own,
          controllableAttrNames,
          indexByName,
          controllable,
        );
      }

      // A controllable's change handler is attached like an event handler, and
      // registers its effect in setup.
      if (controllable?.attrs[1] !== undefined) {
        hasEventHandlers = true;
        addSetupWork(tagSection);
      }

      assertExclusiveAttrs(
        indexByName,
        (msg) => {
          throw tag.get("name").buildCodeFrameError(msg);
        },
        isDefined,
      );

      const contentAttr = attrAt(attributes, indexByName.content);
      if (contentAttr) {
        if (
          getTagDef(tag)?.parseOptions?.openTagOnly &&
          !tagFacts.htmlContentAttr
        ) {
          throw tag.hub.buildError(
            contentAttr,
            `The \`<${tagName}>\` tag cannot have content, so it does not support the \`content\` attribute.`,
          );
        }

        if (isTextOnly) {
          throw tag.hub.buildError(
            contentAttr,
            `The \`<${tagName}>\` tag takes its content from its body as text, so it does not support the \`content\` attribute.`,
          );
        }
      }

      const valueChangeAttr =
        tagName === "input"
          ? attrAt(attributes, indexByName.valueChange)
          : undefined;
      const valueChangeEval =
        valueChangeAttr && evaluate(valueChangeAttr.value);
      const typeAttr = attrAt(attributes, indexByName.type);
      if (
        valueChangeEval &&
        !(isConfident(valueChangeEval) && valueChangeEval.computed == null) &&
        getInputValueMode(typeAttr) === "attribute"
      ) {
        const type = evaluate(typeAttr!.value).computed as string;
        throw tag.hub.buildError(
          valueChangeAttr,
          `\`valueChange\` cannot be used on a \`type="${type}"\` \`<input>\` — user interaction can never change its \`value\`.` +
            (/^[cr]/i.test(type)
              ? " Bind `checked` or `checkedValue` instead."
              : ""),
        );
      }

      handlers?.reverse();
      spread?.reverse();
      const injectsNonce =
        (tagName === "script" || tagName === "style") &&
        indexByName.nonce === undefined;
      const spreadContent =
        !!spread &&
        content === undefined &&
        !node.body.body.length &&
        !isTextOnly &&
        !getTagDef(tag)?.parseOptions?.openTagOnly;
      const tagExtra = (node.extra ??= {});

      let textPlaceholders: undefined | t.Node[];
      if (isTextOnly) {
        for (const child of tag.node.body.body) {
          if (t.isMarkoPlaceholder(child)) {
            (textPlaceholders ||= []).push(child.value);
          } else if (!t.isMarkoText(child)) {
            throw tag.hub.buildError(
              child,
              `Only text is allowed inside a \`<${tagName}>\`.`,
            );
          }
        }
      }

      const usesVar = isTagVarUsed(tag);
      if (
        hasDynamicAttributes ||
        hasEventHandlers ||
        textPlaceholders ||
        injectsNonce ||
        content !== undefined ||
        controllable ||
        usesVar
      ) {
        const nodeBinding = (tagExtra.nodeBinding = createBinding(
          "#" + tagName.toLowerCase(),
          BindingType.dom,
          tagSection,
          undefined,
          undefined,
          undefined,
          undefined,
          !!node.var,
        ));

        if (hasEventHandlers) {
          getProgram().node.extra.isInteractive = true;
        }

        if (content !== undefined) {
          const contentExtra = (attributes[content].value.extra ??= {});
          contentExtra.rendersContent = true;
          linkHolePatcher(tagSection, contentExtra, "patches/attr-content");
        }

        if (spread) {
          const spreadExtra = mergeReferences(
            tagSection,
            tag.node,
            spread.map((index) => attributes[index].value),
          );
          linkHolePatcher(
            tagSection,
            spreadExtra,
            "patches/attrs",
            spreadContent && "patches/attr-content",
            // A spread owning the element's controllable (no static one
            // survives the merge) re-claims it at run time.
            !controllable &&
              controllableElements.has(tagName) &&
              "controllable",
          );

          spreadExtra.rendersContent = true;
          spreadExtra.rendersValue = true;
          // Functions in native tag attrs are only ever invoked (handlers)
          // or stringified from static source, so reads inside can be lazy.
          for (const index of spread) {
            attributes[index].value.extra!.invokeOnly = true;
          }
        }

        let exprExtras: Opt<t.NodeExtra>;
        if (controllable) {
          const values = controllable.attrs.map(
            (index) => attrAt(attributes, index)?.value,
          );
          const controlExtra = mergeReferenceGroup(tagSection, values);
          exprExtras = controlExtra;
          if (values.some(rendersValue)) {
            controlExtra.rendersValue = true;
          }
          // A patched control's entries apply through its type's feature, which
          // loads `patches/control`.
          linkHolePatcher(
            tagSection,
            controlExtra,
            patchControlFeatures[
              getDOMControllableDefaultHelper(
                getControllableHelper(tagName, controllable.state),
                controllable,
              )
            ],
          );
        }

        if (own) {
          for (const index of own) {
            exprExtras = push(exprExtras, attributes[index].value.extra!);
          }
        }
        if (handlers) {
          for (const index of handlers) {
            exprExtras = push(exprExtras, attributes[index].value.extra!);
          }
        }
        if (content !== undefined) {
          exprExtras = push(exprExtras, attributes[content].value.extra!);
        }

        if (textPlaceholders) {
          const textExtra =
            textPlaceholders.length === 1
              ? (textPlaceholders[0].extra ??= {})
              : mergeReferenceGroup(tagSection, textPlaceholders);
          exprExtras = push(exprExtras, textExtra);
          addSetupExpr(tagSection, textPlaceholders[0]);
          textExtra.rendersValue = true;
          linkHolePatcher(tagSection, textExtra, "patches/text-content");
        }

        if (injectsNonce) {
          // The nonce is set in setup, before the element connects, with a spread too.
          addSetupWork(tagSection);
          // A scope a patch creates takes the page's nonce from its shell's setup.
          if (isPatch()) {
            onReasonsSettled(() => {
              if (patchCreatesOrComposes(tagSection)) {
                linkRuntimeFeature("patches/nonce");
              }
            });
          }
        }

        if (hasEventHandlers || usesVar) {
          addAlwaysReason(nodeBinding);
        }

        trackDomVarReferences(tag, nodeBinding);

        addReasonExprs(ensureSlot(nodeBinding), push(exprExtras, tagExtra));
      }

      const write = structure.writeTo(tag);
      // Addressed once exit settles it: a child control flow tag may still
      // bind this tag through the only-child optimization.
      tagExtra[kNodeOp] = structure.node(tag);

      write`<${tagName}`;

      if (own) {
        for (const index of own) {
          const { name, value } = attributes[index] as t.MarkoAttribute;
          const evaluated = evaluate(value);
          if (isConfident(evaluated)) {
            write`${getStaticAttrMarkup(name, evaluated.computed)}`;
          } else if (name === "class" || name === "style") {
            const meta = delimitedAttrMetas[name]!;
            const items = getDelimitedAttrItems(name, meta);
            if (isDynamicAttr(value, meta)) {
              linkHolePatcher(
                tagSection,
                value.extra!,
                items ? `patches/attr-${name}-item` : "patches/attr",
              );
            }
            const { staticParts } = meta;
            if (staticParts.length && items) {
              if (staticParts.every(isLiteralPart)) {
                write`${getStaticAttrMarkup(name, staticParts)}`;
              } else {
                const [delimiter] = delimitedAttrStringify[name];
                write` ${name}="`;
                for (let i = 0; i < staticParts.length; i++) {
                  const part = staticParts[i];
                  if (i) write`${delimiter}`;
                  if (isLiteralPart(part)) {
                    write`${escapeDoubleQuotedAttrValue(part)}`;
                  } else {
                    structure.writeModuleReadTo(tag, part, name === "style");
                  }
                }
                write`"`;
              }
            }
          } else {
            linkHolePatcher(tagSection, value.extra!, "patches/attr");
          }
        }
      }

      write`>`;
      structure.enter(tag);
      tagExtra[kNativeAttrs] = {
        own,
        handlers,
        content,
        controllable,
        spread,
        injectsNonce,
        spreadContent,
      };
    },
    exit(tag) {
      const tagName = getCanonicalTagName(tag);
      const tagExtra = tag.node.extra!;
      const nodeOp = tagExtra[kNodeOp];
      if (nodeOp) nodeOp.binding = tagExtra.nodeBinding;

      if (!getTagDef(tag)?.parseOptions?.openTagOnly) {
        const write = structure.writeTo(tag);
        if (tagName !== "textarea" && getTagFacts(tag).textBody) {
          const textLiteral = bodyToUncoercedText(tag.node.body);
          if (t.isStringLiteral(textLiteral)) {
            write`${textLiteral.value}`;
          }
        }

        write`</${tagName}>`;
      }

      structure.exit(tag);
    },
  },
  translate: translateByTarget({
    html: {
      enter(tag) {
        const tagName = getCanonicalTagName(tag);
        const tagExtra = tag.node.extra!;
        const nodeBinding = tagExtra.nodeBinding;
        const write = writer.writeTo(tag);
        const tagSection = getSection(tag);
        const nodeAccessor =
          nodeBinding && getScopeAccessorLiteral(nodeBinding);

        const { attributes } = tag.node;
        const nativeAttrs = tagExtra[kNativeAttrs]!;
        const { own, handlers, content, controllable, spread, injectsNonce } =
          nativeAttrs;
        const contentAttr = attrAt(attributes, content);
        const skipExpression =
          spread && buildSkipExpression(attributes, nativeAttrs);
        let spreadExpression =
          spread && buildSpreadExpression(attributes, spread, injectsNonce);

        // Name the change-handler slot after the attribute the author wrote;
        // other internal slots get generic serializer descriptions instead.
        if (!isOptimize() && nodeBinding) {
          const changeAttr = attrAt(attributes, controllable?.attrs[1]);
          if (changeAttr) {
            const handler = evaluate(changeAttr.value);
            if (!(isConfident(handler) && handler.computed == null)) {
              setSectionDebugVar(
                tagSection,
                getPrefixedScopeAccessor(
                  nodeBinding,
                  getAccessorPrefix().ControlledHandler,
                ),
                changeAttr.name,
                changeAttr.loc,
              );
            }
          } else if (spreadExpression) {
            // A lone spread is an unambiguous source; with several, a merged
            // property could come from any, so the serializer's generic
            // phrasing (plus the runtime-read property name) stays honest.
            const spreads = tag.node.attributes.filter((attr) =>
              t.isMarkoSpreadAttribute(attr),
            );
            const spreadLoc = spreads.length === 1 && spreads[0].value.loc;
            if (spreadLoc && spreadLoc.start.index != null) {
              const name =
                "..." +
                getFile().code.slice(
                  spreadLoc.start.index,
                  spreadLoc.end.index,
                );
              if (controllableElements.has(tagName)) {
                setSectionDebugVar(
                  tagSection,
                  getPrefixedScopeAccessor(
                    nodeBinding,
                    getAccessorPrefix().ControlledHandler,
                  ),
                  name,
                  spreadLoc,
                );
              }
              setSectionDebugVar(
                tagSection,
                getPrefixedScopeAccessor(
                  nodeBinding,
                  getAccessorPrefix().EventAttributes,
                ),
                name,
                spreadLoc,
              );
            }
          }
        }

        // A controlled `<select>` moves the whole pending buffer into its
        // content arrow at exit, so earlier siblings have to leave it first.
        if (tagName === "select" && (controllable || spreadExpression)) {
          writer.flushBefore(tag);
        }

        write`<${tagName}`;

        if (injectsNonce) {
          if (!spread) write`${callRuntime("_attr_nonce")}`;
          // A patch sends no nonce: a created scope's setup gives it the page's.
          if (isPatch() && patchCreatesOrComposes(tagSection)) {
            getNonceAccessors(tagSection).push(getScopeAccessor(nodeBinding!));
          }
        }

        // A patched control's helper writes the bind and control entries from
        // the values it renders.
        let patchArgs: t.Expression[] = [];
        let writeAtStartOfBody: t.Expression | undefined;

        if (controllable) {
          // The control's attributes read as one group.
          const controlExtra = attrAt(
            attributes,
            controllable.attrs.find(isDefined),
          )!.value.extra!;
          // Client code sets the handler with its value wherever that group reads
          // client state, so a patch writes the handler only with its control.
          if (fillsHole(tagSection, controlExtra)) {
            // Bits: 1 the control's entry, 2 its handler's bind; both take
            // that group. 4 and 8 name an `<input>` value's default writer.
            patchArgs = [
              t.numericLiteral(
                (attrAt(attributes, controllable.attrs[1]) ? 3 : 1) |
                  (controllable.valueMode === "dynamic"
                    ? 4
                    : controllable.valueMode === "attribute"
                      ? 8
                      : 0),
              ),
              ...getExprRootGroupArgs(tagSection, controlExtra),
            ];
          }

          const args = controllable.attrs.map(
            (index, i) =>
              attrAt(attributes, index)?.value || (i === 1 && absentArg(0)),
          );
          if (tagName === "select") {
            htmlSelectArgs.set(tag.node, {
              helper: "_attr_select_value",
              args,
              patchArgs,
            });
          } else if (tagName !== "textarea") {
            write`${callRuntime(
              getControllableHelper(tagName, controllable.state),
              getScopeIdIdentifier(tagSection),
              nodeAccessor,
              ...args,
              ...patchArgs,
            )}`;
          } else if (controllable.attrs[1] === undefined && !patchArgs.length) {
            writeAtStartOfBody = callRuntime("_textarea_value", ...args);
          } else {
            writeAtStartOfBody = callRuntime(
              "_attr_textarea_value",
              getScopeIdIdentifier(tagSection),
              nodeAccessor,
              ...args,
              ...patchArgs,
            );
          }

          if (controllable.attrs[1] !== undefined) {
            addHTMLEffectCall(tagSection, undefined);
          }
        }

        if (
          tagName === "html" &&
          getMarkoOpts().linkAssets &&
          !tag.node.body.body.some(
            (child) =>
              child.type === "MarkoTag" &&
              child.name.type === "StringLiteral" &&
              child.name.value === "head",
          )
        ) {
          // With no `<head>` child (cross-template layouts are not detected),
          // assets flush here to land in the implicit head.
          writeAtStartOfBody = callRuntime("_flush_head");
        }

        if (spreadExpression && !controllable) {
          if (tagName === "select") {
            const spreadIdentifier = declareConstBefore(
              tag,
              "select_input",
              spreadExpression,
            );
            htmlSelectArgs.set(tag.node, {
              helper: "_attrs_select_value",
              args: [spreadIdentifier],
              patchArgs: [],
            });
            spreadExpression = spreadIdentifier;
          } else if (tagName === "textarea") {
            const spreadIdentifier = declareConstBefore(
              tag,
              "textarea_input",
              spreadExpression,
            );
            writeAtStartOfBody = callRuntime(
              "_attrs_textarea_value",
              getScopeIdIdentifier(tagSection),
              nodeAccessor,
              spreadIdentifier,
            );
            spreadExpression = spreadIdentifier;
          }
        }

        if (own) {
          for (const index of own) {
            const { name, value } = attributes[index] as t.MarkoAttribute;
            const evaluated = evaluate(value);

            if (
              value.extra!.rendersValue &&
              fillsHole(tagSection, value.extra)
            ) {
              // The attribute's helper also writes its patch entry (the
              // expression appears once): the element and group args trail.
              write`${buildPatchAttrCall(
                tag,
                tagName,
                name,
                value,
                getScopeIdIdentifier(tagSection),
                getScopeAccessorLiteral(nodeBinding!),
                ...getExprRootGroupArgs(tagSection, value.extra!),
              )}`;
              continue;
            }

            if (tagName === "option" && name === "value") {
              write`${callRuntime("_attr_option_value", value)}`;
              continue;
            }

            write`${
              isConfident(evaluated)
                ? getStaticAttrMarkup(name, evaluated.computed)
                : factorAttrConditional(buildAttrExpression(tag, name, value))
            }`;
          }
        }

        if (handlers) {
          for (const index of handlers) {
            addHTMLEffectCall(tagSection, attributes[index].value.extra);
          }
        }

        const isOpenOnly = getTagDef(tag)?.parseOptions?.openTagOnly;
        const isTextOnly = getTagFacts(tag).textBody;
        const { spreadContent } = nativeAttrs;
        let spreadCall: t.Expression | undefined;

        if (spreadExpression) {
          addHTMLEffectCall(tagSection, tagExtra);
          const scopeIdArg = getScopeIdIdentifier(tagSection);
          const tagNameArg = t.stringLiteral(tagName);
          // A patch write renders the set itself, by its flag and group args.
          let flag: t.Expression | undefined;
          let mask: t.Expression | undefined;
          let group: t.Expression | undefined;
          if (fillsHole(tagSection, tagExtra)) {
            flag = getPatchSpreadFlag(tagName, !!controllable, injectsNonce);
            [mask, group] = getPatchHoleGroupArgs(tagSection, tagExtra);
          }
          if (spreadContent) {
            // A patch pairs through content it writes, a constant group's too: it resumes.
            const markerGuard =
              (!mask && getMarkerGuard(nodeBinding!)) || absentArg(1);
            const site = isPatch() && t.numericLiteral(nextIdSite());
            spreadCall = skipExpression
              ? callRuntime(
                  "_attrs_partial_content",
                  spreadExpression,
                  skipExpression,
                  nodeAccessor,
                  scopeIdArg,
                  tagNameArg,
                  markerGuard,
                  site,
                  flag,
                  mask,
                  group,
                )
              : callRuntime(
                  "_attrs_content",
                  spreadExpression,
                  nodeAccessor,
                  scopeIdArg,
                  tagNameArg,
                  markerGuard,
                  site,
                  flag,
                  mask,
                  group,
                );
          } else {
            spreadCall = skipExpression
              ? callRuntime(
                  "_attrs_partial",
                  spreadExpression,
                  skipExpression,
                  nodeAccessor,
                  scopeIdArg,
                  tagNameArg,
                  flag,
                  mask,
                  group,
                )
              : callRuntime(
                  "_attrs",
                  spreadExpression,
                  nodeAccessor,
                  scopeIdArg,
                  tagNameArg,
                  flag,
                  mask,
                  group,
                );
            write`${spreadCall}`;
          }
        }

        if (isOpenOnly || isTextOnly) {
          write`>`;
        } else if (contentAttr) {
          write`>`;
          const content = contentAttr.value;
          // A `content=` a patch writes ships an `AttrContent` entry (applied as its own
          // signal does) and resumes: the patch pairs through it, a constant group's too.
          const patches = fillsHole(tagSection, content.extra);
          const scopeId = getScopeIdIdentifier(tagSection);
          const markerGuard =
            (!patches && getMarkerGuard(nodeBinding!)) || absentArg(1);
          (tag.node.body.body as t.Statement[]) = [
            t.expressionStatement(
              isPatch()
                ? patches
                  ? callRuntime(
                      "_attr_content",
                      nodeAccessor,
                      scopeId,
                      content,
                      t.numericLiteral(nextIdSite()),
                      markerGuard,
                      ...getPatchHoleGroupArgs(tagSection, content.extra!),
                    )
                  : callRuntime(
                      "_attr_content",
                      nodeAccessor,
                      scopeId,
                      content,
                      t.numericLiteral(nextIdSite()),
                      markerGuard,
                    )
                : callRuntime(
                    "_attr_content",
                    nodeAccessor,
                    scopeId,
                    content,
                    markerGuard,
                  ),
            ),
          ];
        } else if (spreadContent) {
          (tag.node.body.body as t.Statement[]) = [
            t.expressionStatement(spreadCall!),
          ];
        } else {
          write`>`;
        }

        if (writeAtStartOfBody) {
          write`${writeAtStartOfBody}`;
        }
      },
      exit(tag) {
        const tagExtra = tag.node.extra!;
        const nodeBinding = tagExtra.nodeBinding;
        const isOpenOnly = getTagDef(tag)?.parseOptions?.openTagOnly;
        const isTextOnly = getTagFacts(tag).textBody;
        const selectArgs = htmlSelectArgs.get(tag.node);
        const tagName = getCanonicalTagName(tag);
        const tagSection = getSection(tag);
        const skipEndTag = isEndTagWrittenByBranch(nodeBinding);
        const markerReason =
          !skipEndTag && nodeBinding && getWriteReason(nodeBinding);
        // The client reads these from its document, so the scope holds them and
        // their end tags go to the trailer, after the last walk.
        const documentNode =
          tagName === "html"
            ? "_document_element"
            : tagName === "body"
              ? "_document_body"
              : undefined;
        const write = writer.writeTo(tag, !!documentNode);

        const { content, spreadContent } = tagExtra[kNativeAttrs]!;
        // Its body was replaced with a content attribute write.
        if (content !== undefined || spreadContent) {
          writer.flushBefore(tag);
        }

        let statements: t.Statement[] = [];
        if (selectArgs) {
          if (!skipEndTag) {
            write`</${tagName}>`;
          }

          writer.flushInto(tag);
          statements = [
            t.expressionStatement(
              callRuntime(
                selectArgs.helper,
                getScopeIdIdentifier(tagSection),
                nodeBinding && getScopeAccessorLiteral(nodeBinding),
                ...selectArgs.args,
                t.arrowFunctionExpression(
                  [],
                  t.blockStatement(tag.node.body.body),
                ),
                ...selectArgs.patchArgs,
              ),
            ),
          ];
        } else if (isTextOnly) {
          const rawTextHelper = getRawTextEscapeHelper(tagName);
          const textExtra = getTextContentExtra(tag.node);
          if (textExtra && fillsHole(tagSection, textExtra)) {
            write`${buildPatchTextContent(
              tagSection,
              nodeBinding!,
              bodyToText(tag.node.body, tagName === "title"),
              rawTextHelper || "_escape",
              textExtra,
            )}`;
          } else if (rawTextHelper) {
            // Raw text escapers neutralize multi-character tokens, so the whole
            // body escapes as one string: a `</script` split across adjacent
            // interpolations slips past per-placeholder calls.
            const body = bodyToText(tag.node.body);
            write`${
              t.isStringLiteral(body)
                ? htmlContent[rawTextHelper](body.value)
                : callRuntime(rawTextHelper, body)
            }`;
          } else {
            for (const child of tag.node.body.body) {
              if (t.isMarkoText(child)) {
                write`${child.value}`;
              } else if (t.isMarkoPlaceholder(child)) {
                write`${callRuntime("_escape", child.value)}`;
              }
            }
          }
        } else {
          statements = tag.node.body.body as t.Statement[];
        }

        if (!skipEndTag && !isOpenOnly && !selectArgs) {
          if (tagName === "head" && getMarkoOpts().linkAssets) {
            write`${callRuntime("_flush_head")}`;
          }
          write`</${tagName}>`;
        }

        if (markerReason) {
          if (documentNode) {
            writeSlot(findSlot(nodeBinding), importRuntime(documentNode));
          } else {
            writer.markNode(tag, nodeBinding);
          }
        }

        replaceWithStatements(tag, statements);
      },
    },
    dom: {
      enter(tag) {
        const tagExtra = tag.node.extra!;
        const { nodeBinding } = tagExtra;
        // The template holds everything a tag without a node binding writes.
        if (!nodeBinding) return;

        const tagName = getCanonicalTagName(tag);
        const tagSection = getSection(tag);
        const nodeAccessor = getScopeAccessorLiteral(nodeBinding);
        const { attributes } = tag.node;
        const nativeAttrs = tagExtra[kNativeAttrs]!;
        const { own, handlers, content, controllable, spread, injectsNonce } =
          nativeAttrs;
        const contentAttr = attrAt(attributes, content);
        const skipExpression =
          spread && buildSkipExpression(attributes, nativeAttrs);
        const spreadExpression =
          spread && buildSpreadExpression(attributes, spread, injectsNonce);

        // A spread written in setup sets the nonce there itself.
        if (injectsNonce && (!spread || getReferencedBindings(tagExtra))) {
          addStatement(
            "render",
            tagSection,
            undefined,
            callRuntime("_attr_nonce", scopeIdentifier, nodeAccessor),
            true,
          );
        }

        if (controllable) {
          const hasChangeHandler = controllable.attrs[1] !== undefined;
          const helper = getControllableHelper(tagName, controllable.state);
          const defaultHelper = getDOMControllableDefaultHelper(
            helper,
            controllable,
          );
          const valueExtra = attrAt(
            attributes,
            controllable.attrs.find(isDefined),
          )!.value.extra;
          const values = (
            hasChangeHandler
              ? controllable.attrs
              : controllable.attrs.toSpliced(1, 1)
          ).map((index) => attrAt(attributes, index)?.value);
          if (hasChangeHandler && defaultHelper !== `${helper}_default`) {
            values.push(importRuntime(defaultHelper));
          }

          addStatement(
            "render",
            tagSection,
            valueExtra,
            callRuntime(
              hasChangeHandler ? helper : defaultHelper,
              scopeIdentifier,
              nodeAccessor,
              ...values,
            ),
          );

          if (hasChangeHandler) {
            addStatement(
              "effect",
              tagSection,
              undefined,
              callRuntime(`${helper}_script`, scopeIdentifier, nodeAccessor),
            );
          }
        }

        if (own) {
          for (const index of own) {
            const { name, value } = attributes[index] as t.MarkoAttribute;
            // Confident values are recorded into the template at analyze.
            if (isConfident(evaluate(value))) continue;
            if (name !== "class" && name !== "style") {
              addStatement(
                "render",
                tagSection,
                value.extra,
                callRuntime(
                  "_attr",
                  createScopeReadExpression(nodeBinding),
                  t.stringLiteral(name),
                  value,
                ),
                true,
              );
              continue;
            }
            const calls: t.Expression[] = [];
            const meta = getDelimitedAttrMeta(tag, name, value);
            const items = getDelimitedAttrItems(name, meta);
            if (!items) {
              calls.push(
                callRuntime(
                  `_attr_${name}`,
                  createScopeReadExpression(nodeBinding),
                  value,
                ),
              );
            } else {
              const single: { key: string; value: t.Expression }[] = [];
              for (const { key, value } of items) {
                if (isLiteralPart(key) && !/\s/.test(key)) {
                  single.push({ key, value });
                } else {
                  // A style import read or a multi-word key may hold several names.
                  calls.push(
                    callRuntime(
                      "_attr_class_names",
                      createScopeReadExpression(nodeBinding),
                      toDelimitedPartExpression(key),
                      value,
                    ),
                  );
                }
              }

              if (single.length === 1) {
                calls.push(
                  callRuntime(
                    `_attr_${name}_item`,
                    createScopeReadExpression(nodeBinding),
                    t.stringLiteral(single[0].key),
                    single[0].value,
                  ),
                );
              } else if (single.length) {
                calls.push(
                  callRuntime(
                    `_attr_${name}_items`,
                    createScopeReadExpression(nodeBinding),
                    t.objectExpression(
                      single.map(({ key, value }) =>
                        t.objectProperty(toPropertyName(key), value),
                      ),
                    ),
                  ),
                );
              }
            }

            for (const call of calls) {
              addStatement("render", tagSection, value.extra, call, true);
            }
          }
        }

        if (handlers) {
          for (const index of handlers) {
            const { name, value } = attributes[index] as HandlerAttr;
            addStatement(
              "effect",
              tagSection,
              value.extra,
              callRuntime(
                "_on",
                createScopeReadExpression(nodeBinding),
                t.stringLiteral(getEventType(name)),
                value,
              ),
            );
          }
        }

        if (spreadExpression) {
          // A spread claims its controlled attrs during render, unless a
          // static attr owns the controllable and so the slots it wrote.
          const element = controllableElements.get(tagName);
          const spreadHelper = !controllable && element?.spreadHelper;
          const helperArg = spreadHelper && importRuntime(spreadHelper);
          const { spreadContent } = nativeAttrs;
          addStatement(
            "render",
            tagSection,
            tagExtra,
            skipExpression
              ? callRuntime(
                  spreadContent ? "_attrs_partial_content" : "_attrs_partial",
                  scopeIdentifier,
                  nodeAccessor,
                  spreadExpression,
                  skipExpression,
                  helperArg,
                )
              : callRuntime(
                  spreadContent ? "_attrs_content" : "_attrs",
                  scopeIdentifier,
                  nodeAccessor,
                  spreadExpression,
                  helperArg,
                ),
          );

          if (element) {
            importRuntimeFeature(element.feature);
          }
          addStatement(
            "effect",
            tagSection,
            tagExtra,
            callRuntime("_attrs_script", scopeIdentifier, nodeAccessor),
          );
        }

        if (contentAttr) {
          addStatement(
            "render",
            tagSection,
            contentAttr.value.extra,
            callRuntime(
              "_attr_content",
              scopeIdentifier,
              nodeAccessor,
              contentAttr.value,
            ),
            true,
          );
        }
      },
      exit(tag) {
        const tagExtra = tag.node.extra!;
        const nodeBinding = tagExtra.nodeBinding;
        const tagName = getCanonicalTagName(tag);

        if (tagName !== "textarea" && getTagFacts(tag).textBody) {
          const textLiteral = bodyToText(tag.node.body, tagName === "title");
          if (!t.isStringLiteral(textLiteral)) {
            addStatement(
              "render",
              getSection(tag),
              textLiteral.extra,
              callRuntime(
                "_text_content",
                createScopeReadExpression(nodeBinding!),
                textLiteral,
              ),
              true,
            );
          }
        }

        replaceWithStatements(tag);
      },
    },
  }),
} satisfies TemplateVisitor<t.MarkoTag>;

// A text-only body's placeholders, merged into one expression.
function getTextContentExtra(node: t.MarkoTag) {
  for (const child of node.body.body) {
    if (child.type === "MarkoPlaceholder") {
      return getCanonicalExpr(child.value.extra!);
    }
  }
}

function getRelatedControllable(
  tagName: string,
  attributes: t.MarkoTag["attributes"],
  indexByName: Record<string, number | undefined>,
): Controllable | undefined {
  switch (tagName) {
    case "input":
      if ("checked" in indexByName || "checkedChange" in indexByName) {
        return {
          state: "checked",
          stateIsAttr: true,
          attrs: [indexByName.checked, indexByName.checkedChange],
        };
      }

      if (
        "checkedValue" in indexByName ||
        "checkedValueChange" in indexByName
      ) {
        return {
          state: "checkedValue",
          stateIsAttr: false,
          attrs: [
            indexByName.checkedValue,
            indexByName.checkedValueChange,
            indexByName.value,
          ],
        };
      }

      if ("value" in indexByName || "valueChange" in indexByName) {
        // One-way `value=` is default-value semantics on purpose (updates what
        // `form.reset()` restores), not a missing-change-handler mistake.
        const valueMode = getInputValueMode(
          attrAt(attributes, indexByName.type),
        );
        if (valueMode === "attribute" && !("valueChange" in indexByName)) {
          break;
        }

        return {
          state: "value",
          stateIsAttr: true,
          attrs: [indexByName.value, indexByName.valueChange],
          valueMode,
        };
      }
      break;
    case "select":
    case "textarea":
      if ("value" in indexByName || "valueChange" in indexByName) {
        return {
          state: "value",
          stateIsAttr: false,
          attrs: [indexByName.value, indexByName.valueChange],
        };
      }
      break;
    case "details":
    case "dialog":
      if ("open" in indexByName || "openChange" in indexByName) {
        return {
          state: "open",
          stateIsAttr: true,
          attrs: [indexByName.open, indexByName.openChange],
        };
      }
      break;
  }
}

// A controllable attribute the element's controllable does not take is its own.
function addOwnControllableAttrs(
  own: number[] | undefined,
  controllableAttrNames: string[] | undefined,
  indexByName: Record<string, number | undefined>,
  controllable: Controllable | undefined,
) {
  if (controllableAttrNames) {
    for (const name of controllableAttrNames) {
      const index = indexByName[name];
      if (index !== undefined && !controllable?.attrs.includes(index)) {
        (own ||= []).push(index);
      }
    }
  }
  return own;
}

function attrAt(
  attributes: t.MarkoTag["attributes"],
  index: number | undefined,
) {
  return index === undefined
    ? undefined
    : (attributes[index] as t.MarkoAttribute);
}

function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

function getInputValueMode(typeAttr: t.MarkoAttribute | undefined) {
  if (!typeAttr) {
    return;
  }

  const type = evaluate(typeAttr.value);
  if (!isConfident(type)) {
    return "dynamic" as const;
  }

  if (typeof type.computed === "string") {
    switch (type.computed.toLowerCase()) {
      case "button":
      case "checkbox":
      case "hidden":
      case "image":
      case "radio":
      case "reset":
      case "submit":
        return "attribute" as const;
    }
  }
}

function getDOMControllableDefaultHelper(
  helper: ReturnType<typeof getControllableHelper>,
  { valueMode }: Controllable,
) {
  return helper === "_attr_input_value" && valueMode
    ? (`_attr_input_value_${valueMode}_default` as const)
    : (`${helper}_default` as const);
}

// A patched spread's flag: `1` when it claims the element's controllable, `2`
// when it carries the page's nonce (`injectsNonce`), which the live element keeps.
function getPatchSpreadFlag(
  tagName: string,
  controllable: boolean,
  injectsNonce: boolean,
) {
  return !controllable && controllableElements.has(tagName)
    ? t.numericLiteral(1)
    : injectsNonce
      ? t.numericLiteral(2)
      : absentArg(0);
}

// The spread object both outputs write: the spreads and the attributes among
// them, with the nonce the page requires when nothing sets it.
function buildSpreadExpression(
  attributes: t.MarkoTag["attributes"],
  spread: number[],
  injectsNonce: boolean,
) {
  const props: t.ObjectExpression["properties"] = [];
  if (injectsNonce) {
    props.push(
      t.objectProperty(
        t.identifier("nonce"),
        isOutputHTML() && isPatch()
          ? callRuntime("_patch_nonce")
          : t.memberExpression(
              isOutputHTML()
                ? callRuntime("$global")
                : toMemberExpression(scopeIdentifier, getAccessorProp().Global),
              t.identifier("cspNonce"),
            ),
      ),
    );
  }

  for (const index of spread) {
    const attr = attributes[index];
    props.push(
      t.isMarkoSpreadAttribute(attr)
        ? t.spreadElement(attr.value)
        : toObjectProperty(attr.name, attr.value),
    );
  }

  return propsToExpression(props);
}

// The names a spread leaves to what the element writes itself.
function buildSkipExpression(
  attributes: t.MarkoTag["attributes"],
  { own, handlers, controllable }: NativeAttrs,
) {
  const skipProps = new Set<string>();
  if (controllable) {
    for (const index of controllable.attrs) {
      if (index !== undefined) {
        skipProps.add((attributes[index] as t.MarkoAttribute).name);
      }
    }
  }

  if (own) {
    for (const index of own) {
      // Names match the DOM only as the types spell them (lowercase HTML, canonical SVG and
      // MathML camelCase); one authored in another case is removed beside a spread.
      skipProps.add((attributes[index] as t.MarkoAttribute).name);
    }
  }

  if (handlers) {
    for (const index of handlers) {
      const { name } = attributes[index] as HandlerAttr;
      skipProps.add(`on-${getEventType(name)}`);
    }
  }

  if (skipProps.size) {
    return t.objectExpression(Array.from(skipProps, toSkipProperty));
  }
}

function toSkipProperty(name: string) {
  return toObjectProperty(name, t.numericLiteral(1));
}

function getControllableHelper(tagName: string, state: Controllable["state"]) {
  switch (state) {
    case "checked":
      return "_attr_input_checked" as const;
    case "checkedValue":
      return "_attr_input_checkedValue" as const;
    case "open":
      return tagName === "details"
        ? ("_attr_details_open" as const)
        : ("_attr_dialog_open" as const);
    case "value":
      return tagName === "select"
        ? ("_attr_select_value" as const)
        : tagName === "textarea"
          ? ("_attr_textarea_value" as const)
          : ("_attr_input_value" as const);
  }
}

// By the default writer a control's client render passes: the feature applying
// a patch's entries with it.
const patchControlFeatures = {
  _attr_input_checked_default: "patches/control-checked",
  _attr_input_checkedValue_default: "patches/control-checked-value",
  _attr_details_open_default: "patches/control-open",
  _attr_dialog_open_default: "patches/control-open",
  _attr_select_value_default: "patches/control-select",
  _attr_textarea_value_default: "patches/control-input",
  _attr_input_value_default: "patches/control-input",
  _attr_input_value_dynamic_default: "patches/control-input-dynamic",
  _attr_input_value_attribute_default: "patches/control-input-attribute",
} as const;

function assertValidNativeAttrName(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
) {
  const suggestion = getWrongAttrSuggestion(attr.name);
  if (suggestion) {
    throw buildAttrNameError(
      tag,
      attr,
      `\`${attr.name}\` is not a valid attribute, did you mean \`${suggestion}\`?`,
    );
  }
}

function assertNativeAttrValueType(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
) {
  const { name } = attr;
  if (lowercaseOnAttrReg.test(name)) {
    const { value } = attr;
    let invalid = t.isFunction(value);
    if (!invalid) {
      const { computed } = evaluate(value);
      invalid = !!computed && typeof computed !== "string";
    }

    if (invalid) {
      const suggestion = "on" + name[2].toUpperCase() + name.slice(3);
      throw tag.hub.buildError(
        value,
        `The \`${name}\` attribute on a [native tag](https://markojs.com/docs/reference/native-tag) must be a string or a falsey value (\`null\`, \`undefined\`, \`false\`, \`0\`, …). ` +
          `To attach an event listener, use the \`${suggestion}\` [event handler attribute](https://markojs.com/docs/reference/event-handling) instead.`,
        Error,
      );
    }
    return;
  }

  if (
    name === "class" ||
    name === "style" ||
    name === "content" ||
    isEventOrChangeHandler(name)
  ) {
    return;
  }

  if (t.isFunction(attr.value)) {
    throw tag.hub.buildError(
      attr,
      `The \`${name}\` attribute cannot be a function.`,
      Error,
    );
  }

  if (t.isObjectExpression(attr.value)) {
    throw tag.hub.buildError(
      attr,
      `The \`${name}\` attribute cannot be a plain object (it would render as \`[object Object]\`).`,
      Error,
    );
  }
}

// `style=` keys are written verbatim, so a camelCased DOM name like
// `backgroundColor` becomes invalid CSS. Warn with the kebab-case equivalent.
function warnCamelCaseStyleKeys(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
) {
  const { value } = attr;
  const objects =
    value.type === "ObjectExpression"
      ? [value]
      : value.type === "ArrayExpression"
        ? value.elements.filter(
            (el): el is t.ObjectExpression => el?.type === "ObjectExpression",
          )
        : [];

  for (const object of objects) {
    for (const prop of object.properties) {
      if (prop.type !== "ObjectProperty" || prop.computed) continue;
      const { key } = prop;
      const name = getLiteralName(key);
      if (name && !name.includes("-") && /[A-Z]/.test(name)) {
        const kebab = name
          .replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())
          // The lowercase `ms` prefix needs a leading dash: `-ms-…`.
          .replace(/^ms-/, "-ms-");
        diagnosticWarn(tag, {
          label: `\`${name}\` is not a CSS property name; the [\`style=\` object](https://markojs.com/docs/reference/native-tag#style) writes keys out verbatim (unlike the camelCased DOM style API), so this renders as invalid CSS the browser ignores. Use the kebab-case name \`${kebab}\`.`,
          loc: key.loc ?? undefined,
        });
      }
    }
  }
}

function assertNativeHandlerAttr(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
) {
  const kind = isEventHandler(attr.name) ? "event handler" : "change handler";
  if (t.isObjectExpression(attr.value)) {
    throw tag.hub.buildError(
      attr.value,
      `The \`${attr.name}\` ${kind} on a [native tag](https://markojs.com/docs/reference/native-tag) must be a function. Attribute values in Marko are plain JavaScript expressions, not JSX; remove the wrapping \`{ }\` (e.g. \`${attr.name}=myHandler\` or \`${attr.name}() { ... }\`).`,
      Error,
    );
  }
  if (isNoFunction(getValueKind(attr.value, tag))) {
    throw tag.hub.buildError(
      attr.value,
      `The \`${attr.name}\` ${kind} on a [native tag](https://markojs.com/docs/reference/native-tag) must be a function or a falsey value (\`null\`, \`undefined\`, \`false\`, \`0\`, …).`,
      Error,
    );
  }
}

function getCanonicalTagName(tag: t.NodePath<t.MarkoTag>) {
  const tagName = getTagName(tag)!;
  switch (tagName) {
    case "html-script":
      return "script";
    case "html-style":
      return "style";
    default:
      return tagName;
  }
}

// A `<select>` with a `value` attribute matches options by their `value`
// attributes, so nested options must provide one and cannot use `selected`.
function assertOptionInSelectWithValue(tag: t.NodePath<t.MarkoTag>) {
  let parent: t.NodePath | null = tag.parentPath;
  while (parent) {
    if (parent.isMarkoTag()) {
      if (analyzeTagNameType(parent) === TagNameType.NativeTag) {
        const parentName = getCanonicalTagName(parent);
        if (parentName === "select") {
          if (
            parent.node.attributes.some(
              (attr) =>
                t.isMarkoAttribute(attr) &&
                (attr.name === "value" || attr.name === "valueChange"),
            )
          ) {
            let hasValue = false;
            const attributes = tag.get("attributes");
            for (let i = 0; i < attributes.length; i++) {
              const attr = attributes[i].node;
              if (!t.isMarkoAttribute(attr) || attr.name === "value") {
                hasValue = true;
              } else if (attr.name === "selected") {
                throw attributes[i].buildCodeFrameError(
                  "The `selected` attribute is not supported on an `<option>` within a `<select>` that has a `value` attribute; include the option's `value` in the select's `value` instead.",
                );
              }
            }

            if (!hasValue) {
              throw tag.buildCodeFrameError(
                "An `<option>` within a `<select>` that has a `value` attribute must also have a `value` attribute.",
              );
            }
          }
          return;
        }

        if (parentName !== "optgroup") return;
      } else if (!getTagFacts(parent).controlFlow) {
        return;
      }
    } else if (parent.isProgram()) {
      return;
    }

    parent = parent.parentPath;
  }
}

// The html raw text elements, whose token-rewriting escapers only hold in that
// namespace; other text-only tags use `_escape`, which is per-character.
function getRawTextEscapeHelper(tagName: string) {
  switch (tagName) {
    case "script":
      return "_escape_script" as const;
    case "style":
      return "_escape_style" as const;
  }
}

// A known attribute value's markup, the same in the DOM template and in HTML.
function getStaticAttrMarkup(name: string, computed: unknown) {
  switch (name) {
    case "class":
      return _attr_class(computed);
    case "style":
      return _attr_style(computed);
    default:
      return _attr(name, computed);
  }
}

// Distribute the attr helper through a conditional, serializing literal branches
// at build time: `_attr("a", x ? "b" : dyn)` -> `x ? ' a="b"' : _attr("a", dyn)`.
function buildAttrExpression(
  tag: t.NodePath<t.MarkoTag>,
  name: string,
  value: t.Expression,
): t.Expression {
  if (value.type === "ConditionalExpression") {
    return t.conditionalExpression(
      value.test,
      buildAttrExpression(tag, name, value.consequent),
      buildAttrExpression(tag, name, value.alternate),
    );
  }

  const evaluated = evaluate(value);
  if (isConfident(evaluated)) {
    return t.stringLiteral(getStaticAttrMarkup(name, evaluated.computed));
  }

  switch (name) {
    case "class":
      return (
        buildClassAttrExpression(tag, value) ||
        callRuntime("_attr_class", value)
      );
    case "style":
      return buildStyleAttrAnd(value) || callRuntime("_attr_style", value);
    default:
      return (
        buildLogicalAttr(name, value) ||
        callRuntime("_attr", t.stringLiteral(name), value)
      );
  }
}

// Hoist a shared `name=` prefix out of a conditional's two literal branches so it folds
// into static HTML: `x ? ' class=on' : ' class=off'` -> ` class=${x ? "on" : "off"}`.
function factorAttrConditional(value: t.Expression): t.Expression {
  if (value.type !== "ConditionalExpression") {
    return value;
  }

  const consequent = factorAttrConditional(value.consequent);
  const alternate = factorAttrConditional(value.alternate);
  if (
    consequent.type === "StringLiteral" &&
    alternate.type === "StringLiteral"
  ) {
    const a = consequent.value;
    const b = alternate.value;
    const end = commonAttrPrefixEnd([a, b]);
    if (end) {
      return buildStringExpression([
        a.slice(0, end),
        t.conditionalExpression(
          value.test,
          t.stringLiteral(a.slice(end)),
          t.stringLiteral(b.slice(end)),
        ),
      ])!;
    }
  }

  return t.conditionalExpression(value.test, consequent, alternate);
}

// Length of the shared `name=` prefix of serialized attr strings (0 if none).
function commonAttrPrefixEnd(strings: string[]) {
  let prefix = strings[0];
  for (let i = 1; i < strings.length && prefix; i++) {
    const s = strings[i];
    const len = Math.min(prefix.length, s.length);
    let j = 0;
    while (j < len && prefix[j] === s[j]) j++;
    prefix = prefix.slice(0, j);
  }
  return prefix.lastIndexOf("=") + 1;
}

// `x && lit` / `x || lit` / `x ?? lit`: serialize the literal and pass the
// operand to a helper once, e.g. `_attr("a", x && "b")` -> `_attr_and("a", x, ' a="b"')`.
function buildLogicalAttr(name: string, value: t.Expression) {
  if (value.type !== "LogicalExpression") {
    return;
  }

  const right = evaluate(value.right);
  if (!isConfident(right)) {
    return;
  }

  const attr = _attr(name, right.computed);
  const helper =
    value.operator === "&&"
      ? "_attr_and"
      : value.operator === "||"
        ? "_attr_or"
        : "_attr_nullish";
  return callRuntime(
    helper,
    t.stringLiteral(name),
    value.left,
    t.stringLiteral(attr),
  );
}

// style omits a falsy value, so `x && val` is just `x ? val : ""` — the
// operand is used once and no helper is needed (unlike `_attr`).
function buildStyleAttrAnd(value: t.Expression) {
  if (value.type === "LogicalExpression" && value.operator === "&&") {
    const right = evaluate(value.right);
    if (isConfident(right)) {
      return t.conditionalExpression(
        value.left,
        t.stringLiteral(getStaticAttrMarkup("style", right.computed)),
        t.stringLiteral(""),
      );
    }
  }
}

// A `class` of literals, style import reads and toggles without `_attr_class` per render:
// a few toggles index every combination, precomputed or else computed as the module loads.
const MAX_PRECOMPUTED_CLASS_TOGGLES = 4;
function buildClassAttrExpression(
  tag: t.NodePath<t.MarkoTag>,
  value: t.Expression,
) {
  const meta = getDelimitedAttrMeta(tag, "class", value);
  if (!meta.needsWholeValue) return buildClassMarkup(meta);
}

function buildClassMarkup({ staticParts, toggles = [] }: DelimitedAttrMeta) {
  if (toggles.length > MAX_PRECOMPUTED_CLASS_TOGGLES) {
    if (staticParts.length) {
      return callRuntime("_attr_class", buildClassString(staticParts, toggles));
    }
    return;
  }

  // Every toggle combination's parts, indexed by the toggles bit-packed.
  const combos: DelimitedAttrPart[][] = [];
  for (let mask = 0; mask < 1 << toggles.length; mask++) {
    const parts = [...staticParts];
    for (let i = 0; i < toggles.length; i++) {
      const { key, alternate } = toggles[i];
      const part = mask & (1 << i) ? key : alternate;
      if (part) parts.push(part);
    }
    combos.push(parts);
  }

  if (combos.every((parts) => parts.every(isLiteralPart))) {
    return buildPrecomputedClass(
      combos.map((parts) => _attr_class(parts.join(" "))),
      toggles,
    );
  }

  const table = ensureModuleClassMarkup(JSON.stringify(combos), () => {
    const markups = combos.map((parts) =>
      parts.length
        ? callRuntime("_attr_class", buildClassString(parts, []))
        : t.stringLiteral(""),
    );
    return markups.length === 1 ? markups[0] : t.arrayExpression(markups);
  });
  return toggles.length
    ? t.memberExpression(table, buildToggleIndex(toggles), true)
    : table;
}

function buildPrecomputedClass(
  combos: string[],
  toggles: DelimitedAttrValue[],
) {
  if (!toggles.length) {
    return t.stringLiteral(combos[0]);
  }

  if (toggles.length === 1) {
    return t.conditionalExpression(
      toggles[0].value,
      t.stringLiteral(combos[1]),
      t.stringLiteral(combos[0]),
    );
  }

  // Hoist the shared `class=` prefix; the table holds only the value parts.
  const end = commonAttrPrefixEnd(combos);
  const values = combos.map((combo) => combo.slice(end));
  const lookup = t.memberExpression(
    ensureModuleClassMarkup(JSON.stringify(values), () =>
      t.arrayExpression(values.map((value) => t.stringLiteral(value))),
    ),
    buildToggleIndex(toggles),
    true,
  );
  return buildStringExpression([combos[0].slice(0, end), lookup])!;
}

// Class markup declared once per output for each distinct value, shared by every
// element writing it: a precomputed table, or markup computed as the module loads.
const moduleClassMarkups = createOutputMap<string, t.Identifier>();
function ensureModuleClassMarkup(key: string, build: () => t.Expression) {
  let id = moduleClassMarkups.get(key);
  if (!id) {
    moduleClassMarkups.set(key, (id = generateUidIdentifier("class")));
    getProgram().node.body.push(
      t.markoScriptlet(
        [t.variableDeclaration("const", [t.variableDeclarator(id, build())])],
        true,
      ),
    );
  }
  return t.cloneNode(id);
}

// Each toggle's bit, summed to index its combination.
function buildToggleIndex(toggles: DelimitedAttrValue[]) {
  let index: t.Expression = t.conditionalExpression(
    toggles[0].value,
    t.numericLiteral(1),
    t.numericLiteral(0),
  );
  for (let i = 1; i < toggles.length; i++) {
    index = t.binaryExpression(
      "+",
      index,
      t.conditionalExpression(
        toggles[i].value,
        t.numericLiteral(1 << i),
        t.numericLiteral(0),
      ),
    );
  }
  return index;
}

// The class names of `parts`, then each toggle's while its value is truthy.
function buildClassString(
  parts: DelimitedAttrPart[],
  toggles: DelimitedAttrValue[],
) {
  const strs: (string | t.Expression)[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (i) strs.push(" ");
    strs.push(toDelimitedPartExpression(parts[i]));
  }
  for (const { key, value, alternate } of toggles) {
    strs.push(
      t.conditionalExpression(
        value,
        toSpacedClassPart(key),
        toSpacedClassPart(alternate),
      ),
    );
  }
  return buildStringExpression(strs) || t.stringLiteral("");
}

function toDelimitedPartExpression(part: DelimitedAttrPart) {
  return isLiteralPart(part)
    ? t.stringLiteral(part)
    : toModuleReadExpression(part);
}

function toSpacedClassPart(part: DelimitedAttrPart | undefined) {
  return part === undefined
    ? t.stringLiteral("")
    : isLiteralPart(part)
      ? t.stringLiteral(" " + part)
      : t.binaryExpression(
          "+",
          t.stringLiteral(" "),
          toModuleReadExpression(part),
        );
}

// A `class`/`style` value as what writes it: the parts always written, in
// order, and the class names or style properties a value sets.
interface DelimitedAttrMeta {
  /** An item only the whole-value helper (`_attr_class`/`_attr_style`) can write. */
  needsWholeValue: boolean;
  staticParts: DelimitedAttrPart[];
  toggles: DelimitedAttrValue[] | undefined;
}

/** A literal, or a module read: a style import read in a `class`, any in a `style`. */
type DelimitedAttrPart = string | string[];

interface DelimitedAttrValue {
  /** The class names the value toggles, or the style property it sets. */
  key: DelimitedAttrPart;
  value: t.Expression;
  /** The class names written instead while the value is falsy (`c ? a : b`). */
  alternate: DelimitedAttrPart | undefined;
}

const delimitedAttrStringify = {
  class: [" ", stringifyClassEntry],
  style: [";", stringifyStyleEntry],
} as const;

// A style property may appear in only one part, since the client sets an item by itself, and
// a class name once in what the value writes; the server checks module reads as it writes.
function assertUniqueDelimitedNames(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
  { staticParts, toggles = [] }: DelimitedAttrMeta,
) {
  const isClass = attr.name === "class";
  const name = isClass
    ? findRepeatedClassName(staticParts, toggles)
    : findRepeatedName(
        staticParts
          .map<DelimitedAttrPart[]>(getStylePartProperties)
          .concat(toggles.map(toKeyGroup)),
      );
  if (name !== undefined) {
    throw tag.hub.buildError(
      attr,
      isClass
        ? `The class \`${name}\` appears more than once in the \`class\` value; a [class name](https://markojs.com/docs/reference/native-tag#class) may appear only once.`
        : `The style property \`${name}\` is also written by another part of the \`style\` value; a [style property](https://markojs.com/docs/reference/native-tag#style) may appear only once in a \`style\` value.`,
      Error,
    );
  }
}

// The client toggles a class written by itself name by name, split on single spaces.
function assertToggledClassNames(
  tag: t.NodePath<t.MarkoTag>,
  attr: t.MarkoAttribute,
  { toggles = [] }: DelimitedAttrMeta,
) {
  for (const { key, alternate } of toggles) {
    if (
      alternate === undefined &&
      isLiteralPart(key) &&
      !classNamesReg.test(key)
    ) {
      throw tag.hub.buildError(
        attr.value,
        `The toggled class \`${JSON.stringify(key)}\` must separate its [class names](https://markojs.com/docs/reference/native-tag#class) with single spaces.`,
        Error,
      );
    }
  }
}

function getClassNames(part: DelimitedAttrPart | undefined) {
  return part === undefined
    ? []
    : isLiteralPart(part)
      ? part.split(/\s+/).filter(Boolean)
      : [part.join(".")];
}

// Each combination the value writes holds every static name and each toggle's key or
// its alternate, never both, so only those two may share a name.
function findRepeatedClassName(
  staticParts: DelimitedAttrPart[],
  toggles: DelimitedAttrValue[],
) {
  let name = findRepeatedName(
    staticParts
      .flatMap(getClassNames)
      .map(toGroup)
      .concat(toggles.map(getToggleClassNames)),
  );
  for (const { key, alternate } of toggles) {
    name ??= findOwnRepeatedName(key) ?? findOwnRepeatedName(alternate);
  }
  return name;
}

function getToggleClassNames({ key, alternate }: DelimitedAttrValue) {
  return getClassNames(key).concat(getClassNames(alternate));
}

function findOwnRepeatedName(part: DelimitedAttrPart | undefined) {
  return findRepeatedName(getClassNames(part).map(toGroup));
}

function toGroup(name: string) {
  return [name];
}

function getStylePartProperties(part: DelimitedAttrPart) {
  return isLiteralPart(part) ? getStyleProperties(part) : [];
}

function toKeyGroup({ key }: DelimitedAttrValue) {
  return [key];
}

// The patched attribute's helper; class, style and an `<option>`'s value (which
// marks it selected) each have their own, and so do a class's or style's items.
function buildPatchAttrCall(
  tag: t.NodePath<t.MarkoTag>,
  tagName: string,
  name: string,
  value: t.Expression,
  ...trailing: t.Expression[]
) {
  if (tagName === "option" && name === "value") {
    return callRuntime("_attr_option_value", value, ...trailing);
  }
  if (name !== "class" && name !== "style") {
    return callRuntime("_attr", t.stringLiteral(name), value, ...trailing);
  }
  const meta = getDelimitedAttrMeta(tag, name, value);
  const items = getDelimitedAttrItems(name, meta);
  return items
    ? callRuntime(
        `_attr_${name}_items`,
        name === "class"
          ? buildClassString(meta.staticParts, [])
          : buildStyleStatics(meta.staticParts),
        t.objectExpression(items.map(toItemProperty)),
        ...trailing,
      )
    : callRuntime(`_attr_${name}`, value, ...trailing);
}

// A style's static parts as the page renders them: a module read may be an object.
function buildStyleStatics(parts: DelimitedAttrPart[]) {
  return parts.every(isLiteralPart)
    ? t.stringLiteral(parts.join(";"))
    : t.arrayExpression(parts.map(toDelimitedPartExpression));
}

function toItemProperty({
  key,
  value,
}: {
  key: DelimitedAttrPart;
  value: t.Expression;
}) {
  return isLiteralPart(key)
    ? t.objectProperty(toPropertyName(key), value)
    : t.objectProperty(toModuleReadExpression(key), value, true);
}

// A class or style value the template holds whole never needs the element.
function isDynamicAttr(
  value: t.Expression,
  delimitedAttrMeta: DelimitedAttrMeta | undefined,
) {
  return (
    (!delimitedAttrMeta ||
      delimitedAttrMeta.needsWholeValue ||
      !!delimitedAttrMeta.toggles) &&
    !isConfident(evaluate(value))
  );
}

// The values the client writes one at a time, leaving the template's static part
// (none when only the whole value can be written); no item repeats another part's name.
function getDelimitedAttrItems(
  name: "class" | "style",
  { needsWholeValue, toggles }: DelimitedAttrMeta,
) {
  if (needsWholeValue) return;
  const items: { key: DelimitedAttrPart; value: t.Expression }[] = [];
  if (!toggles) return items;
  for (const { key, value, alternate } of toggles) {
    if (
      alternate !== undefined ||
      (name === "style" && (!isLiteralPart(key) || /\s/.test(key)))
    ) {
      return;
    }
    items.push({ key, value });
  }

  return items;
}

function isLiteralPart(part: DelimitedAttrPart): part is string {
  return typeof part === "string";
}

function getDelimitedAttrMeta(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  value: t.Expression,
) {
  const meta: DelimitedAttrMeta = {
    needsWholeValue: false,
    staticParts: [],
    toggles: undefined,
  };
  addDelimitedAttrItem(tag, name, value, meta);
  return meta;
}

function addDelimitedAttrItem(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  item: t.Expression | t.SpreadElement,
  meta: DelimitedAttrMeta,
) {
  switch (item.type) {
    case "ArrayExpression":
      for (const child of item.elements) {
        if (child) addDelimitedAttrItem(tag, name, child, meta);
      }
      return;
    case "SpreadElement":
      if (item.argument.type === "ArrayExpression") {
        addDelimitedAttrItem(tag, name, item.argument, meta);
      } else {
        meta.needsWholeValue = true;
      }
      return;
    case "ObjectExpression":
      addDelimitedAttrObject(tag, name, item, meta);
      return;
  }

  const part = getDelimitedAttrPart(tag, name, item);
  if (part !== undefined) {
    if (part) meta.staticParts.push(part);
  } else if (name === "class" && item.type === "LogicalExpression") {
    // `c && a` toggles like `{ [a]: c }`: a falsy `c` writes nothing either way.
    const key =
      item.operator === "&&" && getDelimitedAttrPart(tag, name, item.right);
    if (key) {
      addToggle(meta, key, item.left, undefined);
    } else {
      meta.needsWholeValue = true;
    }
  } else if (name === "class" && item.type === "ConditionalExpression") {
    const key = getDelimitedAttrPart(tag, name, item.consequent);
    const alternate = getDelimitedAttrPart(tag, name, item.alternate);
    if (key && alternate !== undefined) {
      addToggle(meta, key, item.test, alternate || undefined);
    } else {
      meta.needsWholeValue = true;
    }
  } else {
    meta.needsWholeValue = true;
  }
}

function addDelimitedAttrObject(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  obj: t.ObjectExpression,
  meta: DelimitedAttrMeta,
) {
  for (const prop of obj.properties) {
    const key =
      prop.type === "ObjectProperty"
        ? getDelimitedAttrKey(tag, name, prop)
        : undefined;
    // An empty key writes nothing yet its value still runs.
    if (!key || prop.type !== "ObjectProperty") {
      meta.needsWholeValue = true;
      return;
    }

    const value = prop.value as t.Expression;
    const evaluated = evaluate(value);
    if (!isConfident(evaluated)) {
      addToggle(meta, key, value, undefined);
    } else if (!isLiteralPart(key)) {
      if (evaluated.computed) meta.staticParts.push(key);
    } else {
      const part = delimitedAttrStringify[name][1](key, evaluated.computed);
      if (part) meta.staticParts.push(part);
    }
  }
}

function getDelimitedAttrKey(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  prop: t.ObjectProperty,
): DelimitedAttrPart | undefined {
  if (!prop.computed && prop.key.type === "Identifier") {
    return prop.key.name;
  }

  const key = prop.key as t.Expression;
  const evaluated = evaluate(key);
  if (isConfident(evaluated)) {
    const { computed } = evaluated;
    return typeof computed === "string" || typeof computed === "number"
      ? computed + ""
      : undefined;
  }

  if (name === "class") {
    return getStyleImportRead(tag, key);
  }
}

// A literal's written string (possibly empty), or a module read (see `DelimitedAttrPart`).
function getDelimitedAttrPart(
  tag: t.NodePath<t.MarkoTag>,
  name: "class" | "style",
  value: t.Expression,
): DelimitedAttrPart | undefined {
  const evaluated = evaluate(value);
  if (isConfident(evaluated)) {
    const [delimiter, stringify] = delimitedAttrStringify[name];
    return toDelimitedString(evaluated.computed, delimiter, stringify);
  }

  return name === "class"
    ? getStyleImportRead(tag, value)
    : getModuleRead(tag, value)?.read;
}

function addToggle(
  meta: DelimitedAttrMeta,
  key: DelimitedAttrPart,
  value: t.Expression,
  alternate: DelimitedAttrPart | undefined,
) {
  (meta.toggles ||= []).push({ key, value, alternate });
}

function rendersValue(value: t.Node | undefined) {
  return value?.extra?.rendersValue;
}
