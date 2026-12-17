import type { MarkoMeta } from "@marko/compiler";
import type { TagDefinition, TemplateFile } from "@marko/compiler/babel-utils";
import type * as t from "@marko/compiler/types";

import type { CachedFile } from "../util/compile-file";

const SEEN_TAGS_KEY = Symbol();

type SeenMeta = MarkoMeta & {
  [SEEN_TAGS_KEY]?: Set<TagDefinition>;
};

export function getTaglibLookup(file: t.BabelFile | TemplateFile) {
  return (file as CachedFile).___taglibLookup;
}

export function getTagDefForTagName(
  file: t.BabelFile | TemplateFile,
  tagName: string,
) {
  const tagDef = getTaglibLookup(file).getTag(tagName);

  if (tagDef) {
    const meta = file.metadata.marko as SeenMeta;
    let seen = meta[SEEN_TAGS_KEY];
    if (!seen) {
      seen = meta[SEEN_TAGS_KEY] = new Set();
    }

    if (!seen.has(tagDef)) {
      seen.add(tagDef);
      const { filePath } = tagDef;
      const len = filePath.length;

      if (filePath[len - 14] === "m" && filePath.endsWith("marko-tag.json")) {
        file.metadata.marko.watchFiles.push(filePath);
      }
    }
  }
  return tagDef;
}
