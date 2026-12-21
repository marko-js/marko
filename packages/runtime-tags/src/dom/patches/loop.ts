import { encodeAccessor } from "../../common/helpers";
import { SHELL_REGISTER_PREFIX } from "../../common/meta";
import { toArray } from "../../common/opt";
import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  RendererProp,
  type Scope,
} from "../../common/types";
import { loop, type reorderKeyed } from "../control-flow";
import { runId } from "../queue";
import { _resumed } from "../resume";
import {
  type Patcher,
  patchScope,
  unchangedReadError,
  withCreating,
} from "./apply";
import type { ContentFactory } from "./shells";
import "./shells";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Loop]: unknown[];
  }
}

// `[shellId, key, patch, …]`: a patch (an object) after the shell means each key is its
// row's index, and no shell that the rows pair.
export const createLoopPatcher = (
  reorder?: typeof reorderKeyed,
): Patcher<typeof PatchKey.Loop> => {
  // A row's key is the one its loop's runtime gave it (sent unless every key is
  // its index). Rows link as they come: a created row's entries reach it by index.
  const reconcile = loop(
    ([scope, link, value, keyed]: [Scope, string, unknown[], boolean], cb) => {
      const rows: Scope[] = (scope[link] = []);
      for (let i = 1; i < value.length;) {
        cb(keyed ? value[i++] : i - 1, rows, value[i++]);
      }
    },
    reorder,
  );
  // One per shell (one loop's body), as compiled code builds one per loop, so
  // the shell's markup parses once.
  const reconcilers: Record<string, ReturnType<typeof reconcile>> = {};
  return (scope, accessor, value) => {
    const [shellId, first] = value as [shellId?: string, first?: unknown];
    const keyed = typeof first !== "object";
    const link = AccessorPrefix.BranchScopes + accessor;
    const encoded = MARKO_DEBUG ? accessor : encodeAccessor(accessor);
    // A loop with a shell creates additions; one whose rows pair, its collection
    // taken as unchanged, ships none and never adds.
    const render = shellId
      ? (reconcilers[shellId] ||= reconcile(
          encoded,
          ...(_resumed[SHELL_REGISTER_PREFIX + shellId] as ContentFactory)[
            RendererProp.Shell
          ]!,
          patchRow,
        ))
      : reconcile(encoded, 0, 0, 0, patchRow);
    // A row it would add, keyed as the reconciler keys the page's, means the
    // page's render and the patch's disagree on the collection.
    if (MARKO_DEBUG && !shellId) {
      const rowKeys = new Set(
        toArray<Scope>(scope[link]).map(
          (row, i) => row[AccessorProp.LoopKey] ?? i,
        ),
      );
      for (let i = 1; i < value.length; i += keyed ? 2 : 1) {
        if (!rowKeys.has(keyed ? value[i] : i - 1)) {
          throw unchangedReadError(
            "adds a row the page has no shell for",
            "the `<for>`'s collection",
          );
        }
      }
    }
    render(scope, [scope, link, value, keyed]);
    // A paired row takes its patch once the reconciler has moved it, as a client
    // render's closures reach a kept row, so content it gains connects once.
    (scope[link] as Scope[]).forEach(
      (row, i) =>
        row[AccessorProp.Gen] === runId ||
        patchScope(value[keyed ? i * 2 + 2 : i + 1] as Scope, row),
    );
  };
};

// A row the reconciler creates takes its patch as it is created, so it connects
// filled (custom elements, a CSP nonce), as a created branch does.
function patchRow(row: Scope, rows: unknown, patch: unknown) {
  (rows as Scope[]).push(row);
  if (row[AccessorProp.Gen] === runId) {
    withCreating(patchScope, patch as Scope, row);
  }
}
