import * as attrs from "./core/attrs";
import * as awaitTag from "./core/await";
import * as classTag from "./core/class";
import * as client from "./core/client";
import * as constTag from "./core/const";
import * as debugTag from "./core/debug";
import * as define from "./core/define";
import * as effect from "./core/effect";
import * as exportTag from "./core/export";
import * as forTag from "./core/for";
import * as htmlComment from "./core/html-comment";
import * as id from "./core/id";
import * as ifTag from "./core/if";
import * as importTag from "./core/import";
import * as letTag from "./core/let";
import * as lifecycle from "./core/lifecycle";
import * as log from "./core/log";
import * as returnTag from "./core/return";
import * as script from "./core/script";
import * as server from "./core/server";
import * as show from "./core/show";
import * as staticTag from "./core/static";
import * as style from "./core/style";
import * as tryTag from "./core/try";
import * as interop from "./interop/compile";
import entryBuilder from "./util/entry-builder";
import { analyze, transform, translate } from "./visitors";

export { interop };

// Each core tag's module, by the name its hooks' ids (`<module>:<hook>`) give.
const coreTags: Record<string, Record<string, unknown>> = {
  attrs,
  await: awaitTag,
  class: classTag,
  client,
  const: constTag,
  debug: debugTag,
  define,
  effect,
  export: exportTag,
  for: forTag,
  "html-comment": htmlComment,
  id,
  if: ifTag,
  import: importTag,
  let: letTag,
  lifecycle,
  log,
  return: returnTag,
  script,
  server,
  show,
  static: staticTag,
  style,
  try: tryTag,
};

/** What compiles: a core tag's hook by its id, a visitor, or the entry builder. */
export function load(id: string): unknown {
  switch (id) {
    case "transform":
      return transform;
    case "analyze":
      return analyze;
    case "translate":
      return translate;
    case "entry":
      return entryBuilder;
  }
  const at = id.indexOf(":");
  return coreTags[id.slice(0, at)]?.[id.slice(at + 1)];
}
