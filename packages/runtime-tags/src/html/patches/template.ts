import { ROOT_SCOPE_ID } from "../../common/meta";
import {
  PatchKey,
  PatchRequestKind,
  type RenderedTemplate,
  RendererProp,
  type Template,
  type TemplateInput,
} from "../../common/types";
import { type ServerRenderer, _template, startRender } from "../template";
import { _peek_scope_id, getState } from "../writer";
import { decodeHeld } from "./token";
import {
  PatchPageState,
  PatchRenderState,
  patchBuild,
  getPatchGlobal,
  patchTreeNode,
  ensureScopePatch,
} from "./writer";

export function _template_patch(
  templateId: string,
  renderer: ServerRenderer,
  page?: 1,
) {
  const template = _template(templateId, renderer, page);
  template.render = renderPage;
  template.patch = renderPatch;
  return template;
}

// A patch template's document tracks the structure no patch fills.
function renderPage(
  this: Template & ServerRenderer,
  input: TemplateInput = {},
): RenderedTemplate {
  return startRender(this, input, PatchPageState);
}

function renderPatch(
  this: Template & ServerRenderer,
  input: TemplateInput = {},
  headers?: Headers,
  method?: string,
): RenderedTemplate {
  if (MARKO_DEBUG) {
    // An embedded render (a micro-frame) has no page whose shells a token names.
    if (this[RendererProp.Embed]) {
      throw new Error(
        "Marko patches only render page templates; this template renders embedded, so request it as a document.",
      );
    }
    if (!patchBuild) {
      throw new Error(
        "Marko patches render only once the server names its build with `setPatchBuild`.",
      );
    }
  }
  // Globals re-ship every flush, undefined included, so the live page's
  // `$global` never reads stale.
  const root = (input: unknown) => {
    const state = getState() as PatchRenderState;
    if (MARKO_DEBUG && _peek_scope_id() !== ROOT_SCOPE_ID) {
      throw new Error("A patch render must start at the page root's scope.");
    }
    state.post = method === "POST";
    // What the page holds, which this render adds to.
    const held = headers && heldToken(headers);
    if (held) {
      state.heldShells = decodeHeld(held);
      state.heldCount = state.heldShells?.size || 0;
    }
    const globals = getPatchGlobal(state.$global);
    if (globals) {
      ensureScopePatch(state, ROOT_SCOPE_ID)[PatchKey.Global] = patchTreeNode(
        state,
        globals,
      );
    }
    return this(input);
  };
  return startRender(root, input, PatchRenderState);
}

/** The kind of a request the integration took as a patch request (by its URL), by its headers: none for a browser's load of the URL as anything but a fetch (a `Sec-Fetch-Dest` other than `empty`: another site's `<script src>`, an iframe, a navigation), which gets no patch; else this build's `PatchRequestKind.Patch`, holding nothing without `x-marko-patch` (a crawler's, a static host's or a cache's fetch), or another build's `PatchRequestKind.Stale`.
 * @experimental The patch protocol may change in a minor release. */
export function patchRequestKind(
  headers: Headers,
): PatchRequestKind | undefined {
  const dest = headers.get("sec-fetch-dest");
  if (dest !== null && dest !== "empty") return;
  return headers.get("x-marko-patch")?.startsWith(patchBuild + ";") === false
    ? PatchRequestKind.Stale
    : PatchRequestKind.Patch;
}

/** The headers to set on the answer to a patch request of `kind`, once its route has answered with `response` headers (an integration calls it then, once). Another build's request gets the uncached 412's. Otherwise the answer is kept from other sites (`cross-origin-resource-policy`) and keeps the route's caching, with `private, no-store` where the route names none; one the route caches varies on `x-marko-patch` too, after the route's `vary`, once the request's `headers` hold shells. The `content-type` given is the patch's: set it on the patch alone, so an answer other than the patch (the route's redirect or error) keeps its own type.
 * @experimental The patch protocol may change in a minor release. */
export function patchResponseHeaders(
  kind: PatchRequestKind,
  headers: Headers,
  response = new Headers(),
): Record<string, string> {
  if (kind === PatchRequestKind.Stale) return { "cache-control": "no-store" };
  const added: Record<string, string> = {
    "content-type": "text/javascript;charset=UTF-8",
    "cross-origin-resource-policy": "same-origin",
  };
  if (!response.get("cache-control")) {
    added["cache-control"] = "private, no-store";
  } else if (heldToken(headers)) {
    const vary = response.get("vary");
    if (!vary) {
      added.vary = "x-marko-patch";
    } else if (!/x-marko-patch/i.test(vary)) {
      added.vary = vary + ", x-marko-patch";
    }
  }
  return added;
}

// The request's held-shell token: its `x-marko-patch` value after the build.
function heldToken(headers: Headers) {
  const value = headers.get("x-marko-patch");
  return value && value.slice(value.indexOf(";") + 1);
}
