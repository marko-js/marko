import { getTagDef, getTagDefForTagName } from "@marko/compiler/babel-utils";
import type { TagDefinition } from "@marko/compiler/babel-utils";
import { types as t } from "@marko/compiler/internal/babel";

import { getPathFile } from "../../babel-utils/get-file";
import { compile } from "../../util/compile-file";
import { enter, exit, type HookModule } from "../util/plugin-hooks";

/**
 * Applies custom transformers on tags.
 */
export const visitor: t.Visitor = {
  MarkoTag: {
    enter(path) {
      const transformers = getTransformersForTag(path);
      const { node } = path;

      for (const transformer of transformers) {
        enter(transformer, path, t);
        if (path.node !== node) break; // Stop if node is replaced.
      }
    },
    exit(path) {
      const transformers = getTransformersForTag(path);
      const { node } = path;

      for (const transformer of transformers) {
        exit(transformer, path, t);
        if (path.node !== node) break; // Stop if node is replaced.
      }
    },
  },
};

function getTransformersForTag(path: t.NodePath<t.MarkoTag>) {
  const file = getPathFile(path);
  const { name } = path.node;
  // A dynamic tag has no definition, so it takes no hooks.
  const tagName = (name.type === "StringLiteral" && name.value) || "*";
  const cache = (file[compile].transformers ??= Object.create(null));

  let transformers = cache[tagName];

  if (!transformers) {
    transformers = cache[tagName] = [];
    const addTransformers = (tagDef: TagDefinition | null | undefined) => {
      if (tagDef && tagDef.transformers) {
        for (const transformer of tagDef.transformers) {
          transformers.push(
            ((transformer.hook as HookModule).default ||
              transformer.hook) as HookModule,
          );
        }
      }
    };

    addTransformers(getTagDef(path));

    if (tagName !== "*") {
      addTransformers(getTagDefForTagName(file, "*"));
    }
  }

  return transformers;
}
