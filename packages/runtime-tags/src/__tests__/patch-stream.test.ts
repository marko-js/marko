import assert from "node:assert/strict";

import {
  AccessorPrefix,
  AccessorProp,
  type AwaitCounter,
  PatchKey,
  type Scope,
} from "../common/types";
import { bindRefWait, patchers } from "../dom/patches/apply";
import "../dom/patches/await.feat";

describe("patch stream", () => {
  it("resolves a large list of bound references in order when its body lands", async () => {
    const counter: AwaitCounter = {
      i: 1,
      c() {
        counter.i--;
      },
    };
    const scope = {
      [AccessorProp.ClosestBranch]: {
        [AccessorProp.PlaceholderContent]: 1,
        [AccessorProp.AwaitCounter]: counter,
      },
    } as unknown as Scope;
    patchers[PatchKey.Pending]!(scope, "a", 1);
    // A retry must see the old wait detached even if it runs first.
    bindRefWait!(scope, () => assert.equal(counter.l, undefined), 1);
    let next = 0;
    for (let i = 0; i < 30000; i++) {
      bindRefWait!(scope, () => assert.equal(next++, i), 1);
    }
    // The patch settled before the document linked the body.
    scope[AccessorPrefix.Promise + "a"] = 0;
    counter.c();
    await Promise.resolve();
    assert.equal(next, 30000);
    assert.equal(counter.l, undefined);
  });
});
