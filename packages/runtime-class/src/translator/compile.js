import * as translateElse from "./taglib/core/conditional/translate-else";
import * as translateElseIf from "./taglib/core/conditional/translate-else-if";
import * as translateIf from "./taglib/core/conditional/translate-if";
import * as parseMacro from "./taglib/core/macro/parse";
import * as translateMacro from "./taglib/core/macro/translate";
import migrate from "./taglib/core/migrate";
import * as parseClass from "./taglib/core/parse-class";
import * as parseClient from "./taglib/core/parse-client";
import * as parseExport from "./taglib/core/parse-export";
import * as parseImport from "./taglib/core/parse-import";
import * as parseModuleCode from "./taglib/core/parse-module-code";
import * as parseServer from "./taglib/core/parse-server";
import * as parseStatic from "./taglib/core/parse-static";
import * as transformStyle from "./taglib/core/transform-style";
import * as translateAwait from "./taglib/core/translate-await";
import * as translateFor from "./taglib/core/translate-for";
import * as translateHTMLComment from "./taglib/core/translate-html-comment";
import * as translateIncludeContent from "./taglib/core/translate-include-content";
import * as translateServerOnly from "./taglib/core/translate-server-only";
import * as translateWhile from "./taglib/core/translate-while";
import { entryBuilder } from "./util/add-dependencies";
import { analyze, translate } from "./visitors";

// Each core tag hook, by the id (its module under `taglib/core/`) the core taglib names it by.
const coreHooks = {
  "conditional/translate-else": translateElse,
  "conditional/translate-else-if": translateElseIf,
  "conditional/translate-if": translateIf,
  "macro/parse": parseMacro,
  "macro/translate": translateMacro,
  migrate: migrate,
  "parse-class": parseClass,
  "parse-client": parseClient,
  "parse-export": parseExport,
  "parse-import": parseImport,
  "parse-module-code": parseModuleCode,
  "parse-server": parseServer,
  "parse-static": parseStatic,
  "transform-style": transformStyle,
  "translate-await": translateAwait,
  "translate-for": translateFor,
  "translate-html-comment": translateHTMLComment,
  "translate-include-content": translateIncludeContent,
  "translate-server-only": translateServerOnly,
  "translate-while": translateWhile,
};

/** What compiles: a core tag's hook by its id, a visitor, or the entry builder. */
export function load(id) {
  switch (id) {
    case "analyze":
      return analyze;
    case "translate":
      return translate;
    case "entry":
      return entryBuilder;
  }
  return coreHooks[id];
}
