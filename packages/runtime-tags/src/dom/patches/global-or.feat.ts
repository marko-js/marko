import { decodeAccessor } from "../../common/helpers";
import {
  type Accessor,
  AccessorProp,
  type EncodedAccessor,
  type Scope,
} from "../../common/types";
import { queueRender, runId } from "../queue";
import { installKeyed } from "./global";

// A `$global` signal that also reads other values renders as an intersection of them does: in
// place on a scope created this run, as `_or` does, and otherwise queued by its render id.
installKeyed((signal, keys) => {
  // The render id heads the keys: at their end it would collide with a nested member's closing `0`.
  if (typeof keys[0] == "string") return signal;
  let [id, scopeIdAccessor] = ([] as unknown[]).concat(keys.shift()) as [
    number,
    EncodedAccessor?,
  ];
  // A child's scope offset follows its node, so it is never accessor 0.
  if (!MARKO_DEBUG)
    scopeIdAccessor &&= decodeAccessor(scopeIdAccessor as number);
  return (scope: Scope) =>
    scope[AccessorProp.Gen] === runId
      ? signal(scope)
      : queueRender(
          scope,
          signal,
          id,
          0,
          scopeIdAccessor && scope[scopeIdAccessor as Accessor],
        );
});
