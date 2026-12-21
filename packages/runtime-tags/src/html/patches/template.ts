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
import { decodeShellToken } from "./token";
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
    const header = headers?.get("x-marko-patch");
    const token = header?.slice(patchBuild!.length + 1);
    if (token) state.shells = decodeShellToken(token);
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

/** For a patch URL, skip browser loads other than fetches and distinguish this build from a stale one. A missing header or a bare build id holds no shells.
 * @experimental The patch protocol may change in a minor release. */
export function patchRequestKind(
  headers: Headers,
): PatchRequestKind | undefined {
  const dest = headers.get("sec-fetch-dest");
  if (dest !== null && dest !== "empty") return;
  const header = headers.get("x-marko-patch");
  return header === null ||
    header === patchBuild ||
    header.startsWith(patchBuild + ";")
    ? PatchRequestKind.Patch
    : PatchRequestKind.Stale;
}

/** Apply once after the route answers. Set the returned content type only on a patch.
 * @experimental The patch protocol may change in a minor release. */
export function patchResponseHeaders(
  kind: PatchRequestKind,
  response = new Headers(),
): Record<string, string> {
  if (kind === PatchRequestKind.Stale) return { "cache-control": "no-store" };
  const added: Record<string, string> = {
    "content-type": "text/javascript;charset=UTF-8",
    "cross-origin-resource-policy": "same-origin",
  };
  if (!response.get("cache-control")) {
    added["cache-control"] = "private, no-store";
  } else {
    // Even the first response could hide a later request for a missing shell.
    const vary = response.get("vary");
    if (!vary) {
      added.vary = "x-marko-patch";
    } else if (!/(?:^|,)\s*(?:x-marko-patch|\*)\s*(?:,|$)/i.test(vary)) {
      added.vary = vary + ", x-marko-patch";
    }
  }
  return added;
}
