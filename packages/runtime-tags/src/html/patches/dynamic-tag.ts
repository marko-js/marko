import { normalizeDynamicRenderer } from "../../common/helpers";
import { ROOT_SCOPE_ID, SHELL_REGISTER_PREFIX } from "../../common/meta";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  IdHop,
  UpdatesFrom,
  PatchKey,
  PatchPairing,
  RendererProp,
} from "../../common/types";
import {
  _content as _base_content,
  _content_resume as _base_content_resume,
  _dynamic_tag as _base_dynamic_tag,
} from "../dynamic-tag";
import type { ServerRenderer } from "../template";
import {
  _attr_content as _base_attr_content,
  type GroupMask,
  type State,
  _peek_scope_id,
  _resume_scoped,
  _scope,
  _scope_with_id,
  _subscribe,
  getState,
} from "../writer";
import {
  PatchRenderState,
  popIdHop,
  pushIdHop,
  ALL_SERVER,
  ensurePatchSetup,
  getIds,
  findOwnerDepth,
  getUpdatesFrom,
  isFilledEntry,
  linkBranch,
  normalizeAttrsSet,
  patchWait,
  shipShell,
  withOwnerHops,
  withPairedBranchId,
  withUnpatched,
  writePatchEntry,
  writeRegisteredFill,
  writeRetainedLocals,
} from "./writer";

// A branch or child rendering returned content follows the same choice as a direct render.
export function _return_source(value: unknown) {
  return getContentRenderer(value)?.[RendererProp.Shell]
    ? UpdatesFrom.Server
    : UpdatesFrom.Client;
}

export function _content_resume(
  id: string,
  fn: ServerRenderer,
  scopeId: number,
  locals?: Parameters<typeof _base_content_resume>[3],
) {
  const content = _base_content_resume(id, fn, scopeId, locals);
  const state = getState();
  if (locals && state instanceof PatchRenderState) {
    state.pendingLocals.add(content);
  }
  return content;
}

// A patch pairs a tag whose renderer it renders (a native tag's body too); one
// it skips is the resumed page's to render, so a page renders it unpatched.
export function _dynamic_tag(
  scopeId: number,
  accessor: Accessor,
  tag: unknown,
  inputOrArgs: unknown,
  // Bits: 1 its entry ships the input, 2 the input is statically empty, 4 the
  // page registers what it names; `patched >> 3` is the call site `<id>`s name.
  patched = 0,
  content?: ServerRenderer | 0,
  inputIsArgs?: 1,
  markerGuard?: 1 | 0,
  mask?: GroupMask,
  group?: number,
  // A tag client state names: the client's once its scope exists.
  createdOnly?: 1 | 0,
  // The group its renderer changes by, where not the tag's, and its mask where
  // that differs from the tag's.
  rendererGroup?: number,
  rendererMask?: GroupMask,
  // A patch build passes the variable's registration, which a patch fills.
  tagVar?: 1 | string,
) {
  const pairing =
    patched & 3
      ? writeDynamicTagEntry(
          scopeId,
          PatchKey.DynamicTag + accessor,
          tag,
          patched & 1 && inputOrArgs,
          content ? content[RendererProp.Id]! : 0,
          typeof tagVar === "string" ? tagVar : 0,
          mask,
          group,
          createdOnly,
          rendererGroup,
          rendererMask,
          !!(patched & 4),
        )
      : undefined;
  return renderDynamicTag(
    scopeId,
    accessor,
    tag,
    inputOrArgs,
    content,
    inputIsArgs,
    markerGuard,
    tagVar,
    pairing,
    // A kept tag with constant input needs no param writes; the page may have
    // left those holes unmarked.
    pairing === PatchPairing.Keep && !getUpdatesFrom(mask, group)
      ? 0
      : undefined,
    patched,
  );
}

// Renders a tag a patch treats as `pairing` (`PatchPairing`) says.
function renderDynamicTag(
  scopeId: number,
  accessor: Accessor,
  tag: unknown,
  inputOrArgs: unknown,
  content: ServerRenderer | 0 | undefined,
  inputIsArgs: 1 | undefined,
  markerGuard: 1 | 0 | undefined,
  tagVar: 1 | string | undefined,
  pairing: PatchPairing | undefined,
  // The child's reason where already decided: a kept tag's with constant input.
  givenReason: GroupMask | undefined,
  // `_dynamic_tag`'s bits.
  patched: number,
) {
  const state = getState();
  const isPatchRender = state instanceof PatchRenderState;
  const renderer = normalizeDynamicRenderer<ServerRenderer>(tag);
  // A tag variable can return content the client builds from a shell.
  // Its signal selects that content, but only a patch can fill the holes.
  if (pairing === undefined && renderer) {
    const native = typeof renderer === "string";
    const body = native ? getNativeContent(inputOrArgs) : renderer;
    if (body?.[RendererProp.Shell]) {
      pairing = writeDynamicTagEntry(
        scopeId,
        PatchKey.DynamicTag + accessor,
        tag,
        native && inputOrArgs,
        0,
        0,
      );
    }
  }
  const pairs = pairsContent(
    state,
    scopeId,
    accessor,
    renderer,
    content,
    pairing,
  );
  if (isPatchRender && !pairs) return;
  // A tag only a created scope takes renders unpatched, into its setup.
  const setup = pairing === PatchPairing.Setup;
  const ids = getIds();
  const { unseenFrom } = ids;
  if (isPatchRender && typeof renderer === "function") {
    // In a live scope, client code renders it.
    if (setup) writeRetainedLocals(state, renderer);
    if (content || !(patched & 2)) ids.unseenFrom ||= _peek_scope_id();
    // Content its caller made runs the caller's code.
    else if (renderer[RendererProp.Owner]! < unseenFrom) ids.unseenFrom = 0;
  }
  // The child's groups are unknown: a patch template's page or response
  // writes the tag even where nothing resumes.
  const reason =
    givenReason ?? (markerGuard !== 0 || isPatchRender ? ALL_SERVER : 0);
  pushIdHop(IdHop.Site, MARKO_DEBUG ? [accessor, patched >> 3] : patched >> 3);
  const value =
    !pairs || setup
      ? withUnpatched(() =>
          _base_dynamic_tag(
            scopeId,
            accessor,
            tag,
            inputOrArgs,
            content,
            inputIsArgs,
            markerGuard,
            tagVar ? 1 : undefined,
            setup ? PatchPairing.Render : pairing,
            reason,
            renderPatchedContent,
          ),
        )
      : _base_dynamic_tag(
          scopeId,
          accessor,
          tag,
          inputOrArgs,
          content,
          inputIsArgs,
          markerGuard,
          tagVar ? 1 : undefined,
          pairing,
          reason,
          renderPatchedContent,
        );
  popIdHop();
  // The caller may retain content from a truthy value it returns.
  ids.unseenFrom = unseenFrom || (ids.unseenFrom && value ? ROOT_SCOPE_ID : 0);
  if (!pairs) return value;
  // A template whose own state drives its return keeps the client's value.
  if (
    typeof tagVar === "string" &&
    isPatchRender &&
    typeof renderer === "function" &&
    !statefulReturns.has(renderer[RendererProp.Id])
  ) {
    writeRegisteredFill(scopeId, tagVar, value);
  }
  return value;
}

// Content pairs as a dynamic tag's does: a paired body seeds no creation, and one
// updating from the client is the resumed page's (unpatched, or skipped).
export function renderPatchedContent(
  accessor: Accessor,
  scopeId: number,
  content: ServerRenderer | undefined,
  markerGuard: 1 | 0 | undefined,
  pairing: PatchPairing | undefined,
  // A native dynamic tag's body has none: its element renders one content.
  site?: number,
) {
  const state = getState();
  const renderer = normalizeDynamicRenderer<ServerRenderer>(content);
  const pairs = pairsContent(state, scopeId, accessor, renderer, 0, pairing);
  const ids = getIds();
  const { unseenFrom } = ids;
  if (
    typeof renderer === "function" &&
    renderer[RendererProp.Owner]! < unseenFrom
  ) {
    ids.unseenFrom = 0;
  }
  if (site !== undefined) {
    pushIdHop(IdHop.Site, MARKO_DEBUG ? [accessor, site] : site);
  }
  if (pairing === PatchPairing.Render) {
    _base_attr_content(accessor, scopeId, content, markerGuard);
  } else if (pairs) {
    withPairedBranchId(_peek_scope_id(), () =>
      _base_attr_content(accessor, scopeId, content, markerGuard),
    );
  } else if (!(state instanceof PatchRenderState)) {
    withUnpatched(() =>
      _base_attr_content(accessor, scopeId, content, markerGuard),
    );
  }
  if (site !== undefined) popIdHop();
  ids.unseenFrom = unseenFrom;
}

// Whether a patch renders a tag's content by its `pairing`: paired with the
// live branch, or skipped to wait for its lazy module as a render would.
export function pairsContent(
  state: State,
  scopeId: number,
  accessor: Accessor,
  renderer: ServerRenderer | string | undefined,
  content: unknown,
  pairing: PatchPairing | undefined,
) {
  const pairs =
    pairing === PatchPairing.Render ||
    pairing === PatchPairing.Keep ||
    pairing === PatchPairing.Setup;
  if (pairs && (renderer || content)) {
    const owner =
      typeof renderer === "function" ? renderer[RendererProp.Owner] : undefined;
    if (state instanceof PatchRenderState) {
      linkBranch(
        state,
        scopeId,
        accessor,
        _peek_scope_id(),
        undefined,
        owner,
        pairing === PatchPairing.Setup,
      );
    } else if (owner !== undefined && owner !== scopeId) {
      // A bind follows this same owner after the document drops its scope lookup.
      _scope(_peek_scope_id(), { [AccessorProp.Owner]: _scope_with_id(owner) });
    }
  } else if (!pairs && state instanceof PatchRenderState) {
    const readyId = (renderer as ServerRenderer)?.[RendererProp.ReadyId];
    if (readyId) patchWait(state, readyId);
  }
  return pairs;
}

// Content with no client renderer: a patch binds it to its owner, built from
// its shell; a document leaves it unregistered, as a plain build does.
export function _content(
  id: string,
  fn: ServerRenderer,
  scopeId?: number,
  markupOnly?: 0 | 1,
) {
  const content = _base_content(id, fn, scopeId);
  if (markupOnly !== undefined) {
    content[RendererProp.Shell] = !markupOnly;
    if (getState() instanceof PatchRenderState)
      _resume_scoped(content, SHELL_REGISTER_PREFIX + id, scopeId!);
  }
  return content;
}

// The entry (`key`) of a dynamic tag or a native tag's content: a shell ships its
// id alone, a registered renderer rides the serializer, `0` marks none.
export function writeDynamicTagEntry(
  scopeId: number,
  key: string,
  tag: unknown,
  args: unknown,
  contentId: string | 0,
  varId: string | 0,
  mask?: GroupMask,
  group?: number,
  createdOnly?: 1 | 0,
  rendererGroup?: number,
  rendererMask = mask,
  namesRegistered?: boolean,
) {
  const state = getState();
  const updatesFrom = getUpdatesFrom(mask, group);
  if (state instanceof PatchRenderState) {
    const renderer = normalizeDynamicRenderer<ServerRenderer>(tag);
    const fixed =
      rendererGroup !== undefined &&
      !isFilledEntry(getUpdatesFrom(rendererMask, rendererGroup));
    // A renderer its caller hands unchanged pairs, and its render writes its new
    // input, but for input a native element renders.
    if (
      isFilledEntry(updatesFrom) &&
      (!fixed || typeof renderer === "string")
    ) {
      const id =
        typeof renderer === "function" ? renderer[RendererProp.Id] : undefined;
      // A renderer the client builds from its shell (bound to its owner by the
      // id's prefix) takes no input: the flush's entries render what it would.
      const shell = id && shipShell(state, id, namesRegistered);
      // An element renders its input's content at once, as it does its own.
      const input = typeof renderer === "string" && getNativeContent(args);
      const inputId = input && input[RendererProp.Id];
      shipShell(state, contentId || inputId || 0);
      // A renderer ships its comparable id; a native name ships as `>div`,
      // and args ride as array input.
      const entry: unknown[] = [
        id
          ? withContentOwner(state, scopeId, renderer as ServerRenderer, id)
          : typeof renderer === "string"
            ? ">" + renderer
            : 0,
        contentId ||
          (inputId ? withContentOwner(state, scopeId, input, inputId) : 0),
        (!shell &&
          renderer &&
          (typeof renderer === "string"
            ? normalizeNativeInput(args, renderer)
            : args)) ||
          0,
        varId,
      ];
      while (entry.length > 1 && !entry[entry.length - 1]) entry.pop();
      const value = entry.length > 1 ? entry : entry[0];
      // Client state names the tag: only a scope the flush creates takes it, rendering it
      // itself (`Skip`) where its renderer ships no shell.
      if (createdOnly) {
        ensurePatchSetup(state, scopeId)[key] = value;
        return shell ? PatchPairing.Setup : PatchPairing.Skip;
      }
      writePatchEntry(state, scopeId, key, value);
    } else if (!(updatesFrom & UpdatesFrom.Client)) {
      // No entry ships: the live branch stays paired, a constant group's holes
      // seed nothing in it, and client state renders a live scope's tag itself.
      return createdOnly ? PatchPairing.Skip : PatchPairing.Keep;
    }
  }
  // A tag deriving from a group updating from the client, or named by client
  // state, is the resumed page's to render.
  return createdOnly || updatesFrom & UpdatesFrom.Client
    ? PatchPairing.Skip
    : PatchPairing.Render;
}

function getNativeContent(args: unknown) {
  return getContentRenderer((Array.isArray(args) ? args[0] : args)?.content);
}

// A condition can test a scalar as well as a renderer, before a tag consumes it.
function getContentRenderer(value: unknown) {
  const content = (value as { content?: unknown })?.content || value;
  if (typeof content === "function") return content as ServerRenderer;
}

// A native tag's input as its element renders it; args pass only the first.
function normalizeNativeInput(args: unknown, tagName: string) {
  return Array.isArray(args)
    ? [normalizeAttrsSet(args[0], tagName)]
    : normalizeAttrsSet(args as Record<string, unknown>, tagName);
}

// Content's id behind the hops to its owner; a template has none.
function withContentOwner(
  state: PatchRenderState,
  scopeId: number,
  content: ServerRenderer,
  id: string,
) {
  const ownerId = content[RendererProp.Owner];
  return withOwnerHops(
    ownerId === undefined ? "" : ownerPrefix(state, scopeId, ownerId),
    id,
  );
}

// Content's owner as an id prefix: a `^` per scope up the tag's owner chain (its
// own first), then accessor hops down from it or the root, or up to a row.
function ownerPrefix(
  state: PatchRenderState,
  scopeId: number,
  ownerId: number,
) {
  const up = findOwnerDepth(state, scopeId, ownerId);
  if (up !== undefined) return "^".repeat(up + 1);
  let hops = "";
  let relative: string | undefined;
  for (let cur = ownerId; cur !== ROOT_SCOPE_ID;) {
    if (MARKO_DEBUG && !state.patchLinks[cur]) {
      throw new Error(
        `A patch cannot reach the owner scope ${ownerId} of dynamic tag content.`,
      );
    }
    const link = state.patchLinks[cur];
    if (typeof link.hop !== "string") {
      return relative || branchesUpTo(state, scopeId, cur, hops);
    }
    hops = link.hop + " " + hops;
    cur = link.parent;
    const parentUp = relative ? undefined : findOwnerDepth(state, scopeId, cur);
    if (parentUp !== undefined) relative = "^".repeat(parentUp + 1) + hops;
  }
  return relative && relative.length < hops.length ? relative : hops;
}

// A row is a branch the tag renders inside, reached as the client links it: the
// tag's closest branch, then a parent branch per branch between.
function branchesUpTo(
  state: PatchRenderState,
  scopeId: number,
  rowId: number,
  hops: string,
) {
  let prefix = "^" + AccessorProp.ClosestBranch + " ";
  for (let cur = scopeId; cur !== rowId;) {
    const link = state.patchLinks[cur];
    if (MARKO_DEBUG && !link) {
      throw new Error(
        `Content defined in a \`<for>\` row was rendered outside the row. Only state changed during render, which Marko does not support, can move it there.`,
      );
    }
    if (
      typeof link.hop !== "string" ||
      link.hop.startsWith(AccessorPrefix.BranchScopes)
    ) {
      prefix += AccessorProp.ParentBranch + " ";
    }
    cur = link.parent;
  }
  return prefix + hops;
}

// Templates and content whose own state drives their `<return>`: a dynamic
// tag's patch leaves the variable to the client for them.
export const statefulReturns = new Set<unknown>();

export function _stateful_return(id: string) {
  statefulReturns.add(id);
}
