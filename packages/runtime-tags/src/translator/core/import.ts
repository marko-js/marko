import { type Tag } from "@marko/compiler/babel-utils";

import { parseSingleStatement } from "../util/statement-tag";

export const { parse } = {
  parse(tag) {
    tag.replaceWith(
      parseSingleStatement(
        tag,
        "The [`<import>` tag](https://markojs.com/docs/reference/language#import) takes a single import statement.",
      ),
    );
  },
} as Tag;
