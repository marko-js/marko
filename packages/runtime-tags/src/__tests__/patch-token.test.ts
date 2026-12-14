import assert from "node:assert/strict";

import { _shells, rawShells } from "../html/patches/shells";
import {
  _template_patch,
  patchRequestKind,
  patchResponseHeaders,
} from "../html/patches/template";
import { decodeHeld, encodeBitmap, encodeHeld } from "../html/patches/token";
import {
  _scope,
  PatchRenderState,
  setPatchBuild,
  shipShell,
  writePatchEntry,
} from "../html/patches/writer";
import { _scope_id, getState } from "../html/writer";

describe("patch token", () => {
  it("names held shells by registry index, as a bitmap when shorter", () => {
    _shells({ d: "d;;", d0: "d0;;", d2: "d2;;", b13: "b13;;", ab5: "ab5;;" });
    const ids = new Set(["d", "d2", "ab5"]);
    const token = encodeHeld(ids);
    assert.deepEqual([...decodeHeld(token)!].sort(), [...ids].sort());
  });

  it("voids a token of another registry size", () => {
    const token = encodeHeld(new Set(["d"]));
    _shells({ zz: "zz;;" });
    assert.equal(decodeHeld(token), undefined);
  });

  it("holds nothing for a token that does not parse", () => {
    _shells({ d: "d;;" });
    assert.equal(decodeHeld("!!"), undefined);
    assert.equal(decodeHeld("not base64 at all"), undefined);
  });

  it("holds nothing for an index outside the registry", () => {
    _shells({ d: "d;;" });
    const size = Object.keys(rawShells).length;
    assert.equal(
      decodeHeld(btoa(String.fromCharCode(size * 2, size + 5))),
      undefined,
    );
  });

  it("stays under budget by forgetting its highest indices", () => {
    const registered: Record<string, string> = {};
    const ids = new Set<string>();
    // Larger than a bitmap within budget covers.
    for (let i = 0; i < 8000; i++) {
      const id = "t" + i.toString(36);
      registered[id] = id + ";;";
      if (i % 2) ids.add(id);
    }
    _shells(registered);
    const token = encodeHeld(ids);
    assert.ok(token.length <= 1024, token.length + " > 1024");
    const kept = decodeHeld(token)!;
    assert.ok(kept.size > 500 && kept.size < ids.size, String(kept.size));
    assert.ok(kept.has("t1"), "a low index stays");
  });

  it("encodes a sparse bitmap larger than the function argument limit", () => {
    const bits = new Uint8Array(1 << 18);
    bits[bits.length - 1] = 128;
    // Four bytes for the header, three for the last index.
    assert.equal(atob(encodeBitmap(bits.length * 8, bits)).length, 7);
  });

  it("names a few held shells of a large registry by their deltas", () => {
    const registered: Record<string, string> = {};
    for (let i = 0; i < 100; i++) registered["s" + i] = "s" + i + ";;";
    _shells(registered);
    const ids = new Set(["s1", "s50", "s99"]);
    const token = encodeHeld(ids);
    // Size × 2 as a two byte varint, then three deltas.
    assert.equal(atob(token).length, 5);
    assert.deepEqual([...decodeHeld(token)!].sort(), [...ids].sort());
  });

  it("tells a patch request of another build", () => {
    // No patch renders until the server names its build.
    assert.throws(
      () => _template_patch("t", () => {}, 1).patch({}),
      /setPatchBuild/,
    );
    setPatchBuild("b1");
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "b0;CxU" })),
      "stale",
    );
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "b1;CxU" })),
      "patch",
    );
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "b1;" })),
      "patch",
    );
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "" })),
      "stale",
    );
    // A request without the header (a crawler's, a static host's or a cache's fetch) is a patch.
    assert.equal(patchRequestKind(new Headers()), "patch");
  });

  it("answers a fetch of the URL with a patch and a browser's other loads of it with none", () => {
    setPatchBuild("b1");
    const held = "b1;CxU";
    // Another site's `<script src>`, or a navigation to the URL.
    assert.equal(
      patchRequestKind(
        new Headers({ "sec-fetch-dest": "script", "x-marko-patch": held }),
      ),
      undefined,
    );
    assert.equal(
      patchRequestKind(new Headers({ "sec-fetch-dest": "document" })),
      undefined,
    );
    // The router's fetch.
    assert.equal(
      patchRequestKind(
        new Headers({ "sec-fetch-dest": "empty", "x-marko-patch": held }),
      ),
      "patch",
    );
  });

  it("sends every shell a patch uses to a request without the header", async () => {
    setPatchBuild("b1");
    _shells({ s1: "s1;;<p>s1</p>" });
    // A branch the patch creates from the shell, as its entry names it.
    const page = _template_patch(
      "q",
      () => {
        const state = getState() as PatchRenderState;
        const scopeId = _scope_id();
        writePatchEntry(state, scopeId, "b", shipShell(state, "s1"));
        _scope(scopeId, {});
      },
      1,
    );
    assert.equal(patchRequestKind(new Headers()), "patch");
    assert.match(await page.patch({}, new Headers()), /<p>s1<\/p>/);
    const held = "b1;" + encodeHeld(new Set(["s1"]));
    assert.doesNotMatch(
      await page.patch({}, new Headers({ "x-marko-patch": held })),
      /<p>s1<\/p>/,
    );
  });

  it("keeps a patch's route caching, varying on the request's header once it holds shells, and refuses another build's uncached", () => {
    const type = "text/javascript;charset=UTF-8";
    const corp = "same-origin";
    const uncached = {
      "content-type": type,
      "cross-origin-resource-policy": corp,
      "cache-control": "private, no-store",
    };
    const empty = new Headers({ "x-marko-patch": "b1;" });
    const held = new Headers({ "x-marko-patch": "b1;CxU" });
    const cache = "public, max-age=60";
    // The route names no caching: nothing keeps the patch, held shells or not.
    assert.deepEqual(patchResponseHeaders("patch", new Headers()), uncached);
    assert.deepEqual(patchResponseHeaders("patch", empty), uncached);
    assert.deepEqual(
      patchResponseHeaders("patch", held, new Headers({ vary: "cookie" })),
      uncached,
    );
    // The route caches it: the token varies it only once it holds shells.
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        empty,
        new Headers({ "cache-control": cache }),
      ),
      { "content-type": type, "cross-origin-resource-policy": corp },
    );
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        held,
        new Headers({ "cache-control": cache }),
      ),
      {
        "content-type": type,
        "cross-origin-resource-policy": corp,
        vary: "x-marko-patch",
      },
    );
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        held,
        new Headers({ "cache-control": cache, vary: "accept-language" }),
      ),
      {
        "content-type": type,
        "cross-origin-resource-policy": corp,
        vary: "accept-language, x-marko-patch",
      },
    );
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        held,
        new Headers({ "cache-control": cache, vary: "X-Marko-Patch, cookie" }),
      ),
      { "content-type": type, "cross-origin-resource-policy": corp },
    );
    // The patch's type replaces the one the route names for its document.
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        held,
        new Headers({ "content-type": "text/html;charset=UTF-8" }),
      ),
      uncached,
    );
    assert.deepEqual(
      patchResponseHeaders(
        "stale",
        held,
        new Headers({ "cache-control": cache }),
      ),
      { "cache-control": "no-store" },
    );
  });

  it("opens a patch's body with its build", async () => {
    const page = _template_patch("p", () => {}, 1);
    assert.equal(
      await page.patch({}, new Headers({ "x-marko-patch": "b1;" })),
      "b1\n",
    );
  });
});
