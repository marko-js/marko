import { getFile, getTagDef } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { isEventHandler } from "../../../common/helpers";
import { reportAnalyzeError } from "../../util/analyze-errors";
import { writeBodyStatements } from "../../util/replace-with-statements";
import { settleContent } from "../../util/sections";
import analyzeTagNameType, { TagNameType } from "../../util/tag-name-type";
import { enterHook, exitHook, type TemplateVisitor } from "../../util/visitors";
import AttributeTag from "./attribute-tag";
import CustomTag from "./custom-tag";
import DynamicTag from "./dynamic-tag";
import NativeTag from "./native-tag";

const tagVisitors = {
  [TagNameType.NativeTag]: NativeTag,
  [TagNameType.CustomTag]: CustomTag,
  [TagNameType.DynamicTag]: DynamicTag,
  [TagNameType.AttributeTag]: AttributeTag,
} satisfies Record<TagNameType, unknown>;

const kAnalyzeFailed = Symbol("analyze failed");
declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kAnalyzeFailed]?: boolean;
  }
}

export default {
  analyze: {
    enter(tag) {
      // Collect analyze failures as diagnostics instead of aborting on the first,
      // so all mistakes report together; skip the subtree to limit cascading errors.
      try {
        const tagDef = getTagDef(tag);
        const type = analyzeTagNameType(tag);
        const hook = tagDef?.analyzer?.hook;

        if (!tagDef?.translator) assertNoAttributeArgs(tag);
        if (hook) {
          enterHook(hook, tag);
        } else {
          tagVisitors[type].analyze.enter(tag);
        }
      } catch (err) {
        (tag.node.extra ??= {})[kAnalyzeFailed] = true;
        reportAnalyzeError(tag, err);
        tag.skip();
      }
    },
    exit(tag) {
      if (tag.node.extra?.[kAnalyzeFailed]) return;
      settleContent(tag.get("body"));
      try {
        const hook = getTagDef(tag)?.analyzer?.hook;

        if (hook) {
          exitHook(hook, tag);
          return;
        }

        if (analyzeTagNameType(tag) === TagNameType.NativeTag) {
          NativeTag.analyze.exit(tag);
        }
      } catch (err) {
        (tag.node.extra ??= {})[kAnalyzeFailed] = true;
        reportAnalyzeError(tag, err);
        return;
      }
    },
  },
  translate: {
    enter(tag) {
      const tagDef = getTagDef(tag);

      if (tagDef?.translator) {
        if (tagDef.translator.path) {
          getFile().metadata.marko.watchFiles.push(tagDef.translator.path);
        }
        enterHook(tagDef.translator.hook, tag);
        return;
      }

      tagVisitors[analyzeTagNameType(tag)].translate.enter(tag);
    },

    exit(tag) {
      // Every exit reads its body's children as the statements they became.
      writeBodyStatements(tag.node.body);
      const translator = getTagDef(tag)?.translator;

      if (translator) {
        exitHook(translator.hook, tag);
        return;
      }

      tagVisitors[analyzeTagNameType(tag)].translate.exit(tag);
    },
  },
} satisfies TemplateVisitor<t.MarkoTag>;

function assertNoAttributeArgs(tag: t.NodePath<t.MarkoTag>) {
  for (const attr of tag.get("attributes")) {
    if (attr.isMarkoAttribute() && attr.node.arguments) {
      const { name } = attr.node;
      throw attr.buildCodeFrameError(
        `Unsupported arguments on the \`${name}\` attribute.${isEventHandler(name) ? ` To handle the event, pass a function instead (e.g. \`${name}=myHandler\` or \`${name}() { ... }\`).` : ""}`,
      );
    }
  }
}
