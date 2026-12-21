import { encodeAccessor } from "../../common/helpers";
import { toArray } from "../../common/opt";
import { AccessorPrefix, PatchKey, type Scope } from "../../common/types";
import { _dynamic_tag, rendererKey } from "../control-flow";
import { _attr_content } from "../dom";
import type { Renderer } from "../renderer";
// The tag's branch pairs through a `PatchChild` entry.
import "./child.feat";
import { getRegisteredWithScope } from "../resume";
import { patchers } from "./apply";
import { getContentAt, linkContentOwner } from "./shells";

// `[renderer, contentId, input, varId]` or bare; `>div` is native, else a
// content id (`getContentAt`).
patchers[PatchKey.DynamicTag] = (scope, accessor, entry) => {
  let [renderer, contentId, input, varId] = toArray(entry) as [
    string | Renderer | 0 | undefined,
    string | 0 | undefined,
    unknown,
    string | 0 | undefined,
  ];
  if (typeof renderer === "string") {
    if (renderer[0] === ">") {
      renderer = renderer.slice(1);
    } else {
      renderer = getContentAt(scope, renderer);
      if (
        // The live branch renders this content for this owner; the branch's
        // own entries write whatever its input changed.
        scope[AccessorPrefix.ConditionalRenderer + accessor] ===
        rendererKey(renderer)
      ) {
        return linkContentOwner(scope, accessor, renderer);
      }
    }
  }
  const content = contentId ? getContentAt(scope, contentId, scope) : 0;
  (
    _dynamic_tag(
      MARKO_DEBUG ? accessor : encodeAccessor(accessor),
      content ? (_: Scope) => content : 0,
      varId
        ? (_?: never) => (owner: Scope, value: unknown) =>
            getRegisteredWithScope<(v: unknown) => void>(
              owner,
              varId as string,
            )(value)
        : 0,
      Array.isArray(input) as unknown as 1,
    ) as (scope: Scope, renderer: unknown, getInput?: () => unknown) => void
  )(scope, renderer || undefined, input ? (_?: never) => input : undefined);
  if (content && typeof renderer === "string") {
    // An element that stays takes its input's new content.
    _attr_content(
      scope[AccessorPrefix.BranchScopes + accessor] as Scope,
      MARKO_DEBUG ? `#${renderer.toLowerCase()}/0` : "a",
      content,
    );
  }
};
