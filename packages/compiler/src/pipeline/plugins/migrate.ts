import { getTagDef, getTagDefForTagName } from "@marko/compiler/babel-utils";
import type { TagDefinition } from "@marko/compiler/babel-utils";
import { types as t } from "@marko/compiler/internal/babel";

import { getPathFile } from "../../babel-utils/get-file";
import { compile } from "../../util/compile-file";
import { enter, exit, type HookModule } from "../util/plugin-hooks";

/**
 * Applies custom migrators on tags.
 */
export const visitor: t.Visitor = {
  MarkoTag: {
    enter(path) {
      const migrators = getMigratorsForTag(path);
      const { node } = path;
      for (const migrator of migrators) {
        enter(migrator, path, t);
        if (path.node !== node) break; // Stop if node is replaced.
      }
    },
    exit(path) {
      const migrators = getMigratorsForTag(path);
      const { node } = path;
      for (const migrator of migrators) {
        exit(migrator, path, t);
        if (path.node !== node) break; // Stop if node is replaced.
      }
    },
  },
};

function getMigratorsForTag(path: t.NodePath<t.MarkoTag>) {
  const file = getPathFile(path);
  const { name } = path.node;
  // A dynamic tag has no definition, so it takes no hooks.
  const tagName = (name.type === "StringLiteral" && name.value) || "*";
  const cache = (file[compile].migrators ??= Object.create(null));

  let migrators = cache[tagName];

  if (!migrators) {
    migrators = cache[tagName] = [];
    const addMigrators = (tagDef: TagDefinition | null | undefined) => {
      if (tagDef && tagDef.migrators) {
        for (const migrator of tagDef.migrators) {
          migrators.push(
            ((migrator.hook as HookModule).default ||
              migrator.hook) as HookModule,
          );
        }
      }
    };

    addMigrators(getTagDef(path));

    if (tagName !== "*") {
      addMigrators(getTagDefForTagName(file, "*"));
    }
  }

  return migrators;
}
