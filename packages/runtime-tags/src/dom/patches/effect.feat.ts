import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  type Scope,
} from "../../common/types";
import "./write.feat";
import { catchEnabled, queueEffect, runId } from "../queue";
import { _resumed } from "../resume";
import { patchers } from "./apply";
import "./marked-write.feat";
import { filledReferences } from "./signals";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Effect]: string;
    [PatchKey.QueuedEffect]: string;
  }
}

// A scope's effects by id, or those its render queued: one this flush created queues
// each as it mounts; a live one re-runs each once one of its filled references changed.
patchers[PatchKey.Effect] = patchEffects;
patchers[PatchKey.QueuedEffect] = (scope, _, ids) =>
  patchEffects(scope, _, ids, 1);

// Check live scopes after all renders. A render that queued the same effect
// already marked its reads for this run.
function patchEffects(scope: Scope, _: string, ids: string, queued?: 1) {
  for (const id of ids.split(" ")) {
    const fn = _resumed[id] as (scope: Scope) => void;
    // A mount held by an await reads the latest values when it runs.
    if (catchEnabled && scope[AccessorProp.PendingEffects]?.has(fn)) {
      scope[AccessorPrefix.PatchRead + id] = runId;
    } else if (scope[AccessorProp.Gen] !== runId) {
      queueEffect(
        scope,
        (scope: Scope) => filledReferences[id]!(scope) && fn(scope),
      );
    } else if (!queued) {
      queueEffect(scope, fn);
    }
  }
}
