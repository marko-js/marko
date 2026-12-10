import assert from "node:assert/strict";
import { setImmediate as nextTask } from "node:timers/promises";
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";

import * as RenderDataProp from "../../../common/constants/render-data-prop";
import * as DebugRenderDataProp from "../../../common/constants/render-data-prop.debug";
import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A response that changed a slot (a marked write, a marked bind) is released
// once a later one supersedes it, though no later response changes that slot.
export const config: TestConfig = {
  patches: true,
  // The patched page's own responses; a client render has none.
  skip_csr: true,
  steps: () => {
    let changed!: WeakRef<object>;
    return [
      { title: "a" },
      { title: "b" },
      named(function watchLiveStop(document: Document) {
        changed = new WeakRef(liveStop(document));
      }),
      { title: "b" },
      named(async function assertSupersededReleased() {
        // A WeakRef keeps its target until the task that made it ends.
        await nextTask();
        setFlagsFromString("--expose-gc");
        runInNewContext("gc")();
        assert.equal(
          changed.deref(),
          undefined,
          "A change mark keeps a superseded patch response alive.",
        );
      }),
    ];
  },
};

// The live response's stop (sharing its context), under the debug or the
// optimized key.
function liveStop(document: Document) {
  const render = (document.defaultView as any).M._;
  return (
    render[DebugRenderDataProp.PatchResponse] ||
    render[RenderDataProp.PatchResponse]
  )[0];
}
