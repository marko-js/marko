import { encodeAccessor } from "../../common/helpers";
import { toArray } from "../../common/opt";
import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  type Scope,
} from "../../common/types";
import { loop, type reorderKeyed } from "../control-flow";
import { runId } from "../queue";
import {
  type Patcher,
  patchScope,
  unchangedReadError,
  withCreating,
} from "./apply";
import { getShell } from "./shells";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Loop]: unknown[];
  }
}

// Interleaved `[key, patch, …, shellId?]`: an object head means implicit
// index keys, and the trailing string (a patch never is one) is the shell.
export const createLoopPatcher = (
  reorder?: typeof reorderKeyed,
): Patcher<typeof PatchKey.Loop> => {
  // A row's key is the one its loop's runtime gave it (sent unless every key is
  // its index). Rows link as they come: a created row's entries reach it by index.
  const reconcile = loop(
    (
      [scope, link, value, len, keyed]: [
        Scope,
        string,
        unknown[],
        number,
        boolean,
      ],
      cb,
    ) => {
      const rows: Scope[] = (scope[link] = []);
      for (let i = 0; i < len;) cb(keyed ? value[i++] : i, rows, value[i++]);
    },
    reorder,
  );
  // One per shell (one loop's body), as compiled code builds one per loop, so
  // the shell's markup parses once.
  const reconcilers: Record<string, ReturnType<typeof reconcile>> = {};
  return (scope, accessor, value) => {
    let len = value.length;
    let shellId: string | undefined;
    if (len && typeof value[len - 1] === "string") {
      shellId = value[--len] as string;
    }
    const keyed = typeof value[0] !== "object";
    const link = AccessorPrefix.BranchScopes + accessor;
    const encoded = MARKO_DEBUG ? accessor : encodeAccessor(accessor);
    // A loop with a shell creates additions; one whose rows pair, its collection
    // taken as unchanged, ships none and never adds.
    const render = shellId
      ? (reconcilers[shellId] ||= reconcile(
          encoded,
          ...getShell(shellId)!,
          patchRow,
        ))
      : reconcile(encoded, 0, 0, 0, patchRow);
    // A paired row takes its patch once the reconciler has moved it, as a client
    // render's closures reach a kept row, so content it gains connects once.
    const apply = (_?: never) => {
      render(scope, [scope, link, value, len, keyed]);
      (scope[link] as Scope[]).forEach(
        (row, i) =>
          row[AccessorProp.Gen] === runId ||
          patchScope(value[keyed ? i * 2 + 1 : i] as Scope, row),
      );
    };
    // A row it would add, keyed as the reconciler keys the page's, means the
    // page's render and the patch's disagree on the collection.
    if (MARKO_DEBUG && !shellId) {
      const rowKeys = new Set(
        toArray<Scope>(scope[link]).map(
          (row, i) => row[AccessorProp.LoopKey] ?? i,
        ),
      );
      for (let i = 0; i < len; i += keyed ? 2 : 1) {
        if (!rowKeys.has(keyed ? value[i] : i)) {
          throw unchangedReadError(
            "adds a row the page has no shell for",
            "the `<for>`'s collection",
          );
        }
      }
    }
    if (shellId) withCreating(apply);
    else apply();
  };
};

// A row the reconciler creates takes its patch as it is created, so it connects
// filled (custom elements, a CSP nonce), as a created branch does.
function patchRow(row: Scope, rows: unknown, patch: unknown) {
  (rows as Scope[]).push(row);
  if (row[AccessorProp.Gen] === runId) patchScope(patch as Scope, row);
}
