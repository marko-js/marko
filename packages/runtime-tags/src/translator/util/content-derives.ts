import { isAttributeTag } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { type Binding } from "./bindings";
import { getTagName } from "./get-tag-name";
import { analyzeAttributeTags, getAttrTagPaths } from "./nested-attribute-tags";
import { concat, type OneMany, type Opt } from "./optional";
import { type KnownExprs } from "./reasons";
import { getSection, getSectionForBody, type Section } from "./sections";
import { createAnalysisMap } from "./state";

const contentDerivesBySection = createAnalysisMap<
  Section,
  Map<
    t.NodePath<t.MarkoTag>,
    { binding: OneMany<Binding>; exprs: KnownExprs | undefined }
  >
>();

function createContentDerives() {
  return new Map();
}

export function setTagContentDerives(
  tag: t.NodePath<t.MarkoTag>,
  binding: Opt<Binding>,
  exprs?: KnownExprs,
) {
  if (binding) {
    contentDerivesBySection
      .ensure(getSection(tag), createContentDerives)
      .set(tag, { binding, exprs });
  }
}

export function finalizeContentDerives(section: Section) {
  const contentDerives = contentDerivesBySection.get(section);
  if (contentDerives) {
    for (const [tag, { binding, exprs }] of contentDerives) {
      setContentDerives(tag, tag.node.extra!, binding, exprs);
    }
  }
}

function setContentDerives(
  tag: t.NodePath<t.MarkoTag>,
  tagExtra: t.MarkoTagExtra,
  binding: OneMany<Binding>,
  exprs: KnownExprs | undefined,
  properties?: Opt<string>,
  skip?: true,
) {
  if (!skip) {
    const contentSection = getSectionForBody(tag.get("body"));
    if (contentSection) {
      contentSection.derives = {
        tag: tagExtra,
        binding,
        properties: concat(properties, "content"),
        exprs,
      };
    }
  }

  const attrTagLookup = analyzeAttributeTags(tag);

  if (!attrTagLookup) return;

  const attrTags = getAttrTagPaths(tag);

  for (const child of attrTags) {
    if (child.isMarkoTag()) {
      if (isAttributeTag(child)) {
        const attrTagMeta = attrTagLookup[getTagName(child)];
        setContentDerives(
          child,
          tagExtra,
          binding,
          exprs,
          concat(properties, attrTagMeta.name),
        );
      } else {
        setContentDerives(child, tagExtra, binding, exprs, properties, true);
      }
    }
  }
}
