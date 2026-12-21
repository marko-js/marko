import assert from "node:assert/strict";

import * as PatchResponseProp from "../../../common/constants/patch-response-prop";
import type { TestConfig } from "../../main.test";
import { lastResponse } from "../../utils/patch-response";
import { named } from "../../utils/resolve";

// A bound function can keep the token after its response has ended.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => {
    let changed: ReturnType<typeof lastResponse>;
    return [
      { title: "a" },
      { title: "b" },
      named(function assertCompleted(document: Document) {
        changed = lastResponse(document);
        assert.ok(changed[PatchResponseProp.Stop]);
        assert.equal(changed[PatchResponseProp.Apply], undefined);
        assert.equal(changed[PatchResponseProp.Done], undefined);
      }),
      { title: "b" },
      named(function assertSuperseded() {
        assert.equal(changed.length, 0);
      }),
    ];
  },
};
