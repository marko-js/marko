import assert from "node:assert/strict";

import { _content_resume, _dynamic_tag } from "../html/patches/dynamic-tag";
import { _shells, rawShells } from "../html/patches/shells";
import {
  _template_patch,
  patchRequestKind,
  patchResponseHeaders,
} from "../html/patches/template";
import {
  decodeShellToken,
  encodeBitmap,
  encodeShellToken,
} from "../html/patches/token";
import {
  _patch_write,
  _scope,
  PatchRenderState,
  setPatchBuild,
  shipShell,
  writePatchEntry,
} from "../html/patches/writer";
import { _scope_id, getState } from "../html/writer";

describe("patch token", () => {
  it("distinguishes held and requested shells in a bitmap", () => {
    _shells({ d: "d;;", d0: "d0;;", d2: "d2;;", b13: "b13;;", ab5: "ab5;;" });
    const ids = new Map([
      ["d", true],
      ["d2", false],
      ["ab5", true],
    ]);
    const token = encodeShellToken(ids);
    assert.deepEqual(decodeShellToken(token), ids);
  });

  it("voids a token of another registry size", () => {
    const token = encodeShellToken(new Map([["d", true]]));
    _shells({ zz: "zz;;" });
    assert.equal(decodeShellToken(token), undefined);
  });

  it("holds nothing for a token that does not parse", () => {
    _shells({ d: "d;;" });
    assert.equal(decodeShellToken("!!"), undefined);
    assert.equal(decodeShellToken("not base64 at all"), undefined);
  });

  it("holds nothing for an index outside the registry", () => {
    _shells({ d: "d;;" });
    const size = Object.keys(rawShells).length;
    assert.equal(
      decodeShellToken(btoa(String.fromCharCode(size * 2, size * 2))),
      undefined,
    );
  });

  it("stays under budget by forgetting its highest indices", () => {
    const registered: Record<string, string> = {};
    const ids = new Map<string, boolean>();
    // Larger than a bitmap within budget covers.
    for (let i = 0; i < 8000; i++) {
      const id = "t" + i.toString(36);
      registered[id] = id + ";;";
      ids.set(id, !!(i % 2));
    }
    _shells(registered);
    const token = encodeShellToken(ids);
    assert.ok(token.length <= 1024, token.length + " > 1024");
    const kept = decodeShellToken(token)!;
    assert.ok(kept.size > 500 && kept.size < ids.size, String(kept.size));
    assert.ok(kept.get("t1"), "a low held index stays");
    assert.ok(!kept.has("t0"), "requested shells drop first");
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
    const ids = new Map([
      ["s1", true],
      ["s50", true],
      ["s99", false],
    ]);
    const token = encodeShellToken(ids);
    // The last delta skips the rest of the held indices.
    assert.equal(atob(token).length, 6);
    assert.deepEqual(decodeShellToken(token), ids);
  });

  it("tells a patch request of another build", () => {
    // No patch renders until the server names its build.
    assert.throws(
      () => _template_patch("t", () => {}, 1).patch({}),
      /setPatchBuild/,
    );
    // Headers require byte strings and strip spaces at either end.
    for (const id of ["", " b1", "b1 ", "b;1", "b\u0100"]) {
      assert.throws(() => setPatchBuild(id), /Invalid patch build id/);
    }
    setPatchBuild("b1");
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "b1" })),
      "patch",
    );
    assert.equal(
      patchRequestKind(new Headers({ "x-marko-patch": "b10" })),
      "stale",
    );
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

  it("sends every shell a patch uses to a request without a token", async () => {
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
    // Even a build id that looks like a valid token holds nothing on its own.
    const build = encodeShellToken(new Map([["s1", true]]));
    setPatchBuild(build);
    assert.equal(patchRequestKind(new Headers()), "patch");
    assert.match(await page.patch({}, new Headers()), /<p>s1<\/p>/);
    assert.match(
      await page.patch({}, new Headers({ "x-marko-patch": build })),
      /<p>s1<\/p>/,
    );
    const held = build + ";" + build;
    assert.doesNotMatch(
      await page.patch({}, new Headers({ "x-marko-patch": held })),
      /<p>s1<\/p>/,
    );
  });

  it("varies cacheable patches from the first response and preserves the route's vary", () => {
    const type = "text/javascript;charset=UTF-8";
    const corp = "same-origin";
    const uncached = {
      "content-type": type,
      "cross-origin-resource-policy": corp,
      "cache-control": "private, no-store",
    };
    assert.deepEqual(patchResponseHeaders("patch"), uncached);
    assert.deepEqual(
      patchResponseHeaders(
        "patch",
        new Headers({ vary: "cookie", "content-type": "text/html" }),
      ),
      uncached,
    );
    const headers = new Headers({ "cache-control": "public, max-age=60" });
    for (const [route, vary] of [
      ["", "x-marko-patch"],
      ["accept-language", "accept-language, x-marko-patch"],
      ["x-marko-patch-extra", "x-marko-patch-extra, x-marko-patch"],
      ["cookie, X-Marko-Patch", undefined],
      ["*", undefined],
    ] as const) {
      if (route) headers.set("vary", route);
      const added = patchResponseHeaders("patch", headers);
      assert.equal(added["content-type"], type);
      assert.equal(added["cross-origin-resource-policy"], corp);
      assert.equal(added["cache-control"], undefined);
      assert.equal(added.vary, vary);
    }
    assert.deepEqual(patchResponseHeaders("stale"), {
      "cache-control": "no-store",
    });
  });

  it("reads what content in a generator needs as a string", async () => {
    setPatchBuild("b1");
    const picked = _template_patch(
      "d",
      (input) => {
        const scopeId = _scope_id();
        _patch_write(
          scopeId,
          "PatchWrite:pages",
          (function* () {
            yield (input as { content: unknown }).content;
          })(),
        );
        _scope(scopeId, {});
      },
      1,
    );
    const page = _template_patch(
      "c",
      () => {
        const scopeId = _scope_id();
        const content = _content_resume(
          "c1",
          () => {},
          scopeId,
          (scope) =>
            scope
              ? [{ title: _patch_write(scopeId, "PatchWrite:title", "late") }]
              : [],
        );
        _dynamic_tag(scopeId, "a", picked, {}, 2, content);
        _scope(scopeId, {});
      },
      1,
    );
    const headers = new Headers({ "x-marko-patch": "b1;" });
    const patch = String(page.patch({}, headers));
    assert.match(patch, /late/);
    assert.equal(patch, await page.patch({}, headers));
  });

  it("opens a patch's body with its build", async () => {
    setPatchBuild("b1");
    const page = _template_patch("p", () => {}, 1);
    assert.equal(
      await page.patch({}, new Headers({ "x-marko-patch": "b1;" })),
      "b1\n",
    );
  });
});
