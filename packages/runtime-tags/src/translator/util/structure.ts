import { types as t } from "@marko/compiler";
import { getFile, getProgram, importNamed } from "@marko/compiler/babel-utils";

import { ReservedId, WalkCode, WalkRangeSize } from "../../common/types";
import { type Binding, BindingType, createBinding } from "./bindings";
import buildStringExpression, {
  appendLiteral,
} from "./build-string-expression";
import * as Step from "./constants/step";
import { generateUidIdentifier } from "./generate-uid";
import { getParentTag } from "./get-parent-tag";
import { getOnlyChildParentTagName } from "./is-only-child-in-parent";
import { isOutputHTML } from "./marko-config";
import { toModuleReadExpression } from "./module-read";
import { callRuntime } from "./runtime";
import {
  ContentType,
  getSection,
  getSectionForBody,
  isKnownChild,
  type Section,
  StructureKind,
  type StructureOp,
  type StructureNode,
  type StructureRef,
} from "./sections";
import { createOutputRecord, createOutputSectionRecord } from "./state";
import { followsStaticText } from "./static-text";
import { type LoadImportConfig } from "./tag-import";
import { withLeadingComment } from "./with-comment";

const walkCodeToName = {
  [WalkCode.Get]: "get",
  [WalkCode.Replace]: "replace",
  [WalkCode.EndChild]: "endChild",
  [WalkCode.BeginChild]: "beginChild",
  [WalkCode.BeginChildWithVar]: "beginChildWithVar",
  [WalkCode.DynamicTagWithVar]: "dynamicTagWithVar",
  [WalkCode.Next]: "next",
  [WalkCode.Over]: "over",
  [WalkCode.Out]: "out",
  [WalkCode.Multiplier]: "multiplier",
  [WalkCode.NextEnd]: "nextEnd",
  [WalkCode.OverEnd]: "overEnd",
  [WalkCode.OutEnd]: "outEnd",
  [WalkCode.MultiplierEnd]: "multiplierEnd",
};

export function enter(path: t.NodePath<any>) {
  getSection(path).structure?.push(Step.Enter);
}

export function exit(path: t.NodePath<any>) {
  getSection(path).structure?.push(Step.Exit);
}

export function enterShallow(path: t.NodePath<any>) {
  getSection(path).structure?.push(Step.Enter, Step.Exit);
}

export function child(
  tag: t.NodePath<t.MarkoTag>,
  name: string,
  renderer?: StructureRef,
  load?: LoadImportConfig,
) {
  getSection(tag).structure?.push({
    kind: StructureKind.Child,
    name,
    binding: tag.node.extra!.childScopeBinding!,
    renderer,
    load,
  });
}

// Records the client template's markup into the section structure stream.
export function writeTo(path: t.NodePath<any>) {
  const { structure } = getSection(path);
  return (strs: TemplateStringsArray, ...exprs: string[]): void => {
    if (!structure) return;
    const exprsLen = exprs.length;
    pushMarkup(structure, strs[0]);

    for (let i = 0; i < exprsLen; i++) {
      pushMarkup(structure, exprs[i]);
      pushMarkup(structure, strs[i + 1]);
    }
  };
}

export function writeModuleReadTo(
  path: t.NodePath<any>,
  read: string[],
  style: boolean,
) {
  getSection(path).structure?.push({
    kind: StructureKind.ModuleRead,
    read,
    style,
  });
}

// Text beside a static `${"literal"}`, or across a tag that renders no node, is one
// DOM text node with the text before it: only the run's first node emits a walk step.
export function writeTextTo(path: t.NodePath<any>, value: string) {
  if (value) {
    getSection(path).structure?.push({ kind: StructureKind.Text, value });
  }
  if (!followsStaticText(path)) {
    enterShallow(path);
  }
}

function pushMarkup(structure: StructureOp[], str: string) {
  if (!str) return;
  const last = structure.length - 1;
  if (typeof structure[last] === "string") {
    structure[last] += str;
  } else {
    structure.push(str);
  }
}

// A node the markup renders, held in `binding` (set later while unknown).
export function node(path: t.NodePath<t.MarkoTag>, binding?: Binding) {
  return addNode(path, binding, false);
}

// A placeholder's text node, or the `<!>` marker its text replaces where text
// beside it may merge with it (`undefined` settles at the section's edge).
export function text(
  path: t.NodePath<t.MarkoPlaceholder>,
  binding: Binding,
  marker: boolean | undefined,
) {
  getSection(path).structure?.push({
    kind: StructureKind.Node,
    binding,
    marker,
    text: true,
  });
}

// A `<!>` marker that what renders in its place replaces.
export function marker(path: t.NodePath<t.MarkoTag>, binding: Binding) {
  addNode(path, binding, true);
}

// The node binding of a `<!>` marker of the tag's own, as its only node.
export function markerNode(tag: t.NodePath<t.MarkoTag>, section: Section) {
  const binding = createBinding("#text", BindingType.dom, section);
  marker(tag, binding);
  enterShallow(tag);
  return binding;
}

// A control flow tag that is its element's only child is addressed by that
// element, else by a marker of its own.
export function controlFlowNode(tag: t.NodePath<t.MarkoTag>, section: Section) {
  const extra = (tag.node.extra ??= {});
  const parentTagName = getOnlyChildParentTagName(tag);
  if (parentTagName) {
    const parentTag = getParentTag(tag)!.node;
    return (extra.nodeBinding = (parentTag.extra ??= {}).nodeBinding ??=
      createBinding(
        "#" + parentTagName.toLowerCase(),
        BindingType.dom,
        section,
      ));
  }

  return (extra.nodeBinding = markerNode(tag, section));
}

function addNode(
  path: t.NodePath<t.MarkoTag>,
  binding: Binding | undefined,
  marker: boolean,
) {
  const { structure } = getSection(path);
  if (!structure) return;
  const op: StructureNode = {
    kind: StructureKind.Node,
    binding,
    marker,
  };
  structure.push(op);
  return op;
}

type ResolvedPart = string | t.Expression;
interface ResolvedStructure {
  writes: ResolvedPart[];
  walks: ResolvedPart[];
  walkComment: string[];
  steps: Step.Value[];
}

// Resolves a section's structure stream into its inert template markup and walks, as
// written: ancestors the HTML parser implies (a <tbody> around a <tr>) are not walked.
function resolveStructure(section: Section) {
  const resolved: ResolvedStructure = {
    writes: [""],
    walks: [""],
    walkComment: [],
    steps: [],
  };
  if (section.content?.startType === ContentType.Dynamic) {
    separate(resolved);
  }
  let textEdge: undefined | "own" | "child";
  const writeText = (value: string) => {
    if (textEdge === "child") {
      separate(resolved);
    }
    appendLiteral(resolved.writes, value);
    textEdge = "own";
  };

  for (const op of section.structure!) {
    if (typeof op === "string") {
      appendLiteral(resolved.writes, op);
      textEdge = undefined;
    } else if (typeof op === "number") {
      resolved.steps.push(op);
    } else {
      switch (op.kind) {
        case StructureKind.Text:
          writeText(op.value);
          break;
        case StructureKind.ModuleRead: {
          const read = toModuleReadExpression(op.read);
          resolved.writes.push(
            op.style ? callRuntime("_attr_style_text", read) : read,
            "",
          );
          textEdge = undefined;
          break;
        }
        case StructureKind.Node: {
          if (!op.binding) continue;
          const marker = op.marker ?? isKnownChild(section);
          if (op.text && !marker) {
            writeText(" ");
          }
          const withVar = hasScopeOffset(op.binding);
          const code = marker
            ? withVar
              ? WalkCode.DynamicTagWithVar
              : WalkCode.Replace
            : WalkCode.Get;
          flushSteps(resolved);
          resolved.walkComment.push(walkCodeToName[code]);
          appendLiteral(resolved.walks, String.fromCharCode(code));
          if (marker) {
            appendLiteral(resolved.writes, "<!>");
            textEdge = undefined;
          }
          break;
        }
        case StructureKind.Child: {
          const withVar = hasScopeOffset(op.binding);
          // A shell composes a lazy child, as the flush creating it waits for
          // its module; the dom template leaves one to its own load.
          const composed = isOutputHTML() && !!op.load;
          const renderer = op.load && !composed ? undefined : op.renderer;
          // The walk steps over a lazy child's marker: into the composed
          // child, or past the one its load renders.
          if (composed) resolved.steps.push(Step.Enter, Step.Exit);
          const content = refContent(renderer);
          // A child with no content has no node for the walker to reach.
          if (content) {
            if (textEdge && content.startType === ContentType.Text) {
              separate(resolved);
            }
            textEdge =
              content.endType === ContentType.Text ? "child" : undefined;
            flushSteps(resolved);
          }
          const template = renderer && resolveRef(renderer, "template");
          if (template) {
            resolved.writes.push(template, "");
          }
          resolved.walkComment.push(`<${op.name}${withVar ? "/var" : ""}>`);
          appendLiteral(
            resolved.walks,
            String.fromCharCode(
              withVar ? WalkCode.BeginChildWithVar : WalkCode.BeginChild,
            ),
          );
          const walks = renderer && resolveRef(renderer, "walks");
          if (walks) {
            resolved.walks.push(walks, "");
          }
          appendLiteral(resolved.walks, String.fromCharCode(WalkCode.EndChild));
          if (op.load && !composed) resolved.steps.push(Step.Enter, Step.Exit);
          break;
        }
      }
    }
  }

  if (section.content?.endType === ContentType.Dynamic) {
    separate(resolved);
  }

  flushSteps(resolved);
  return resolved;
}

// A dom binding reserves only its scope offset, which the walker holds right
// after the node.
export function hasScopeOffset(nodeBinding: Binding) {
  return nodeBinding.reserveSize >= ReservedId.ScopeOffset;
}

function separate(resolved: ResolvedStructure) {
  appendLiteral(resolved.writes, "<!>");
  resolved.steps.push(Step.Enter, Step.Exit);
}

function refContent(ref: StructureRef | undefined) {
  const section =
    ref &&
    (ref.kind === StructureKind.SectionRef ? ref.section : ref.program.section);
  return section?.content;
}

// A ref reads this compile's identifier for a renderer part: a sibling
// section's declared constant, or a child export (imported unless this program).
function resolveRef(ref: StructureRef, part: "template" | "walks") {
  if (ref.kind === StructureKind.SectionRef) {
    return declareSectionMeta(ref.section)[
      part === "template" ? "writes" : "walks"
    ];
  }
  const name = ref.program.exportNames![part];
  // Sections survive the per-compile AST clone; the extra objects do not.
  if (ref.program.section === getProgram().node.extra.section) {
    declareOwnExports();
    return t.identifier(name);
  }
  return importNamed(getFile(), ref.path, name, `${ref.hint}_${part}`);
}

interface SectionMeta {
  walks: t.Expression | undefined;
  writes: t.Expression | undefined;
  declared: boolean;
}

export const getSectionMeta = createOutputSectionRecord<SectionMeta>(
  (section) => {
    if (!section.structure || section.dropped) {
      return { walks: undefined, writes: undefined, declared: false };
    }
    const { writes, walks, walkComment } = resolveStructure(section);
    const walkLiteral = buildStringExpression(walks, true);
    if (walkLiteral) {
      withLeadingComment(walkLiteral, walkComment.join(", "));
    }
    return {
      walks: walkLiteral,
      writes: buildStringExpression(writes, true),
      declared: false,
    };
  },
);

// Writes the program's template and walks exports between the constants they
// read and the constants that read them. Every needed section meta must exist first.
export function writeStructureExports(program: t.NodePath<t.Program>) {
  const { walks, writes } = getSectionMeta(getSectionForBody(program)!);
  const exportNames = program.node.extra.exportNames!;
  const { decls, exportsAt = decls.length } = getMetaDecls();
  if (exportsAt < decls.length) {
    program.node.body.unshift(
      t.variableDeclaration("const", decls.slice(exportsAt)),
    );
  }
  program.node.body.unshift(
    t.exportNamedDeclaration(
      t.variableDeclaration("const", [
        t.variableDeclarator(
          t.identifier(exportNames.template),
          writes || t.stringLiteral(""),
        ),
      ]),
    ),
    t.exportNamedDeclaration(
      t.variableDeclaration("const", [
        t.variableDeclarator(
          t.identifier(exportNames.walks),
          walks || t.stringLiteral(""),
        ),
      ]),
    ),
  );

  if (exportsAt) {
    program.node.body.unshift(
      t.variableDeclaration("const", decls.slice(0, exportsAt)),
    );
  }
}

// Declaring a section's parts first resolves its meta, which declares the
// sections it references, so this list is always in dependency order.
const getMetaDecls = createOutputRecord<{
  decls: t.VariableDeclarator[];
  exportsAt?: number;
}>(() => ({ decls: [] }));
function declareSectionMeta(section: Section) {
  const meta = getSectionMeta(section);
  if (!meta.declared) {
    meta.declared = true;
    const { walks, writes } = meta;
    const { decls } = getMetaDecls();

    if (walks) {
      meta.walks = generateUidIdentifier(`${section.name}__walks`);
      decls.push(t.variableDeclarator(meta.walks, walks));
    }
    if (writes) {
      meta.writes = generateUidIdentifier(`${section.name}__template`);
      decls.push(t.variableDeclarator(meta.writes, writes));
    }
  }

  return meta;
}

// The program's exports take their place in the list at their first reader,
// after the sections their own meta declares.
function declareOwnExports() {
  const state = getMetaDecls();
  if (state.exportsAt === undefined) {
    getSectionMeta(getProgram().node.extra.section!);
    state.exportsAt = state.decls.length;
  }
}

function flushSteps({ walks, walkComment, steps }: ResolvedStructure) {
  if (!steps.length) return;

  const walkCodes: WalkCode[] = [];
  let walkString = "";
  let depth = 0;

  for (const step of steps) {
    if (step === Step.Enter) {
      depth++;
      walkCodes.push(WalkCode.Next);
    } else {
      depth--;
      if (depth >= 0) {
        // delete back to and including previous NEXT
        walkCodes.length = walkCodes.lastIndexOf(WalkCode.Next);
        walkCodes.push(WalkCode.Over);
      } else {
        // delete back to previous OUT
        walkCodes.length = walkCodes.lastIndexOf(WalkCode.Out) + 1;
        walkCodes.push(WalkCode.Out);
        depth = 0;
      }
    }
  }

  // annotated because `let` widens a union of number literals to `number`
  let current: WalkCode = walkCodes[0];
  let count = 0;

  for (const walk of walkCodes) {
    if (walk !== current) {
      walkComment.push(`${walkCodeToName[current]}(${count})`);
      walkString += nCodeString(current, count);
      current = walk;
      count = 1;
    } else {
      count++;
    }
  }

  walkComment.push(`${walkCodeToName[current]}(${count})`);
  walkString += nCodeString(current, count);
  steps.length = 0;
  appendLiteral(walks, walkString);
}

function nCodeString(code: WalkCode, number: number) {
  switch (code) {
    case WalkCode.Next:
      return toCharString(number, code, WalkRangeSize.Next);
    case WalkCode.Over:
      return toCharString(number, code, WalkRangeSize.Over);
    case WalkCode.Out:
      return toCharString(number, code, WalkRangeSize.Out);
    default:
      throw new Error(`Unexpected walk code: ${code}`);
  }
}

function toCharString(number: number, startCode: number, rangeSize: number) {
  let result = "";

  if (number >= rangeSize) {
    const multiplier = Math.floor(number / rangeSize);
    result += toCharString(
      multiplier,
      WalkCode.Multiplier,
      WalkRangeSize.Multiplier,
    );
    number -= multiplier * rangeSize;
  }

  result += String.fromCharCode(startCode + number);
  return result;
}

/** `_content` strips trailing exit codes before it walks, so a renderer that
 * reaches the runtime through it never needs them on the wire. */
export function trimTrailingExits(walks: t.Expression | undefined) {
  if (!t.isStringLiteral(walks)) return walks;
  const value = walks.value.replace(/[^\0-1]+$/, "");
  return value === walks.value
    ? walks
    : value
      ? withLeadingComment(t.stringLiteral(value), getComment(walks))
      : undefined;
}

function getComment(node: t.Node) {
  return node.leadingComments?.[0]?.value.trim() || "";
}
