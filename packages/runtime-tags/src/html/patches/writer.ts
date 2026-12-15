import {
  getEventType,
  isEventHandler,
  isNotNullishOrFalse,
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../../common/helpers";
import { ROOT_SCOPE_ID } from "../../common/meta";
import { encodeIdKey, encodeIdSite } from "../../common/patch-path";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  type Falsy,
  IdHop,
  UpdatesFrom,
  PatchKey,
  RenderDataProp,
  RendererProp,
} from "../../common/types";
import { getRegistered, setDebugInfo } from "../serializer";
import type { ServerRenderer } from "../template";
import {
  type Boundary,
  type Chunk,
  type GroupMask,
  type PartialScope,
  type ScopeInternals,
  type Channel,
  State,
  _resume_locals as _base_resume_locals,
  _subscribe as _base_subscribe,
  _var as _base_var,
  _html,
  _peek_scope_id as _base_peek_scope_id,
  _resume_scoped,
  _scope as _base_scope,
  _scope_with_id,
  _script as _base_script,
  $chunk,
  getContext,
  getScopeId,
  getState,
  kBranchId,
  getGroupReason,
  withBranchId,
  withContext,
} from "../writer";
import { PatchSerializerState } from "./serializer";
import { quotedShell, rawShells, setupShells } from "./shells";
import { encodeShellToken } from "./token";

// The server's build: what a patch page's render data names, the prefix of
// its requests' header (`patchRequestKind`) and the first line of a patch it answers.
export let patchBuild: string | undefined;

// A generated id names its declaration under the hops its render passed
// through: each row key and call site, the root's address first.
export function _id(declaration: string) {
  const ids = getIds();
  for (let hop = ids.built - 1; hop < ids.depth; hop++) {
    ids.addresses[hop + 1] =
      ids.addresses[hop] +
      encodeHop(ids.path[hop * 2] as IdHop, ids.path[hop * 2 + 1]);
  }
  ids.built = ids.depth + 1;
  return ids.addresses[ids.depth] + (MARKO_DEBUG ? "-" : "") + declaration;
}

// The hops a render is under, two entries each (kind, value), and the first
// `built` addresses of them.
export interface IdPath {
  path: (string | number | [Accessor, number])[];
  depth: number;
  addresses: string[];
  built: number;
}

// The render enters a row or a call site; an address built
// deeper is stale.
export function pushIdHop(
  kind: IdHop,
  value: string | number | [Accessor, number],
) {
  const ids = getIds();
  if (ids.built > ids.depth + 1) ids.built = ids.depth + 1;
  ids.path[ids.depth * 2] = kind;
  ids.path[ids.depth++ * 2 + 1] = value;
}

// The render leaves the hop it entered last (`_patch_child_end` after a known
// child's call).
export function popIdHop() {
  getIds().depth--;
}

// Leaves a known child's call site. A page links a `<define>` body called below its owner
// to that owner here, after the body's own write, as pairing cannot.
export function _patch_child_end(childScopeId?: number, ownerScopeId?: number) {
  popIdHop();
  if (ownerScopeId && !(getState() instanceof PatchRenderState)) {
    _scope(childScopeId!, {
      [AccessorProp.Owner]: _scope_with_id(ownerScopeId),
    } as PartialScope);
  }
}

// The hops the render is under: later content's copy in its chunk's context
// (`State.captureContext`), else the state's.
const kIdPath = Symbol("Id Path");
export function getIds() {
  return (
    (getContext(kIdPath) as IdPath | undefined) ??
    (getState() as PatchPageState).ids
  );
}

// Debug ids keep to CSS identifier characters: each hop follows `-`, a number key as
// written, a string key between `_`s, and a call site as `<accessor>_<number>`.
function encodeHop(kind: IdHop, value: IdPath["path"][number]) {
  if (kind === IdHop.Row) {
    return MARKO_DEBUG
      ? "-" +
          (typeof value === "number"
            ? escapeDebugIdKey(value + "")
            : "_" + escapeDebugIdKey(value as string) + "_")
      : encodeIdKey(value as string | number);
  }
  return MARKO_DEBUG
    ? "-" +
        (value as [string, number])[0].replace(nonIdUnit, "") +
        "_" +
        (value as [string, number])[1]
    : encodeIdSite(value as number);
}

// A debug key writes each code unit but a letter or digit as `_` and its four hex digits.
const nonIdUnit = /[^a-zA-Z0-9]/g;
function escapeDebugIdKey(key: string) {
  return key.replace(nonIdUnit, escapeDebugIdUnit);
}

function escapeDebugIdUnit(unit: string) {
  return "_" + unit.charCodeAt(0).toString(16).padStart(4, "0");
}

/** Names this server's build, which must change with any server or client output, before a patch page renders.
 * @experimental The patch protocol may change in a minor release. */
export function setPatchBuild(build: string) {
  if (MARKO_DEBUG && !/^[^"\\<;\0-\x1f\x7f]+$/.test(build)) {
    throw new Error(
      `Invalid patch build id ${JSON.stringify(build)}: it is written raw in a script, in headers and as a patch's first line, so it must be non-empty and cannot hold " \\ < ; or control characters.`,
    );
  }
  patchBuild = build;
}

// Set while rendering structure patch renders skip (its branch expression
// derives from a group updating from the client): no patch fills its reads.
const kUnpatched = Symbol("Unpatched");

export function inUnpatched() {
  return !!getContext(kUnpatched);
}

export function withUnpatched<T>(cb: () => T): T;
export function withUnpatched<T, U>(cb: (value: U) => T, value: U): T;
export function withUnpatched<T, U>(cb: (value?: U) => T, value?: U): T {
  return withContext(kUnpatched, 1, cb, value);
}

// On where a patch render leaves a group to the client alone: the server computes nothing
// that reads it.
export function _client_renders(mask: GroupMask, group?: number) {
  return getState() instanceof PatchRenderState
    ? _client_guard(mask, group)
    : 0;
}

// The lazy modules a patch render is inside: a write there makes the flush
// wait for each of them.
const kReadyIds = Symbol("Ready Ids");

export function withPatchReadyId<T>(
  readyId: string,
  cb: (input: unknown) => T,
  input: unknown,
): T {
  const readyIds = getPatchReadyIds();
  return withContext(
    kReadyIds,
    readyIds ? [...readyIds, readyId] : [readyId],
    cb,
    input,
  );
}

function getPatchReadyIds() {
  return getContext(kReadyIds) as string[] | undefined;
}

// The branch a patch renders whose expression nothing behind can change.
const kPairedBranch = Symbol("Paired Branch");

// Whether a flush may create the scopes rendering here: in a branch not paired
// (the client decides by divergence).
export function inCreatable() {
  const branchId = getContext(kBranchId);
  return branchId !== undefined && branchId !== getContext(kPairedBranch);
}

// Renders a branch a flush pairs but never creates.
export function withPairedBranchId<T>(branchId: number, cb: () => T): T {
  return withBranchId(branchId, pairBranch<T, void, void>, cb);
}

// The renderer of a branch a flush pairs but never creates (a loop's rows, an
// `<await>` body), in the branch its caller opens, as `withPairedBranchId` renders.
export function pairedBranch<A, B>(cb: (a: A, b: B) => void) {
  return (a: A, b: B) => pairBranch(cb, a, b);
}

function pairBranch<T, U, V>(cb: (a: U, b: V) => T, a: U, b: V): T {
  return withContext(kPairedBranch, getContext(kBranchId), cb, a, b);
}

// The highest owner with a client branch: a gate asks whether its scope or a later one made an
// instance some consumer renders as a client branch, in whatever order they reported.
export function addClientBranch(
  state: PatchRenderState,
  id: string,
  owner: number,
) {
  if (owner > ((state.clientBranches ??= new Map()).get(id) ?? -1)) {
    state.clientBranches.set(id, owner);
  }
}

// The setup ids a setup envelope names, each written once: several locals may
// derive from one closure.
export function addSetupId(
  state: PatchRenderState,
  scopeId: number,
  id: string,
) {
  const setup = ensurePatchSetup(state, scopeId);
  const setupIds = (state.setupIds ??= new Map());
  let ids = setupIds.get(setup);
  if (!ids) setupIds.set(setup, (ids = new Set()));
  if (!ids.has(id)) {
    ids.add(id);
    setup[PatchKey.Render] = setup[PatchKey.Render]
      ? setup[PatchKey.Render] + " " + id
      : id;
  }
}

// Structural patch entries hold their child patch objects, so the root
// patch IS the flush tree and one ordinary serializer flush emits it.
export function writePatchEntry(
  state: PatchRenderState,
  scopeId: number,
  key: string,
  value: unknown,
) {
  // `undefined` survives to the wire (`$`): it overwrites, never elides.
  ensureScopePatch(state, scopeId)[key] = value;
}

export function peekScopePatch(state: PatchRenderState, scopeId: number) {
  return state.patchTree?.[scopeId];
}

// A branch's patch opens detached before its render: the `Branch` entry
// embeds it, so no write inside links it to the parent first.
export function openScopePatch(state: PatchRenderState, scopeId: number) {
  return (ensurePatchTree(state)[scopeId] = patchTreeNode(state, {}));
}

// A node the patch writers build: nothing else holds it, so the patch
// serializer writes it without tracking its identity.
export function patchTreeNode<T extends object>(
  state: PatchRenderState,
  node: T,
) {
  (state.patchTreeNodes ||= new Set()).add(node);
  return node;
}

// A scope's setup envelope, in its patch.
export function ensurePatchSetup(
  state: PatchRenderState,
  scopeId: number,
  key: typeof PatchKey.Setup | typeof PatchKey.SetupValues = PatchKey.Setup,
) {
  return (ensureScopePatch(state, scopeId)[key] ??= patchTreeNode(
    state,
    {},
  )) as Record<string, unknown>;
}

export function ensureScopePatch(
  state: PatchRenderState,
  scopeId: number,
): Record<string, unknown> {
  const readyIds = getPatchReadyIds();
  if (readyIds) for (const readyId of readyIds) patchWait(state, readyId);
  const patches = ensurePatchTree(state);
  let patch = patches[scopeId];
  if (!patch) {
    linkScopePatch(
      state,
      scopeId,
      (patch = patches[scopeId] = patchTreeNode(state, {})),
    );
  }
  return patch;
}

// Hangs a scope's patch off its parent's entry, or roots it.
export function linkScopePatch(
  state: PatchRenderState,
  scopeId: number,
  patch: Record<string, unknown>,
) {
  const link = state.patchLinks[scopeId];
  if (link) {
    // A scope writing after its parent's structural entry re-links through it.
    const { parent, hop } = link;
    if (typeof hop === "string") {
      const entry = link.catches ? patchTreeNode(state, [patch, 1]) : patch;
      const key = linkKey(link);
      if (state.setupLinks?.has(scopeId)) {
        ensurePatchSetup(state, parent)[key] = entry;
      } else {
        ensureScopePatch(state, parent)[key] = entry;
      }
    } else {
      // An item's index ships afresh in each flush linking it.
      (
        (ensureScopePatch(state, parent)[PatchKey.LoopItem + hop[0]] ??=
          patchTreeNode(state, [])) as unknown[]
      ).push(hop[1], patch);
    }
  } else if (scopeId === ROOT_SCOPE_ID) {
    // Every other patch nests inside an ancestor's structural entry rooted
    // here (`queueScope` is patch-inert, so the root registers directly).
    _base_scope(scopeId, patch);
    const { channel } = $chunk;
    channel.writeScopes[scopeId] = patch;
    channel.flushScopes = true;
  }
}

// The next flush that writes names the lazy modules first needed since the last
// one did (`PatchRenderState.addResumes`); later flushes wait behind it.
export function patchWait(state: PatchRenderState, readyId: string) {
  const readyIds = (state.readyIds ||= new Set());
  if (readyIds.has(readyId)) return;
  readyIds.add(readyId);
  (state.patchFlushReadyIds ??= new Set()).add(readyId);
}

// The flush's merge tree of patches by scope; `joinFlush` drops it.
function ensurePatchTree(state: PatchRenderState) {
  return (state.patchTree ??= {});
}

// Every group server-sourced, for a child whose groups the caller cannot see;
// bit 0, which no group uses, keeps it apart from any mask, as `ALL_GROUPS`.
export const ALL_SERVER = 0x55555555;

// Where a group updates from: its 2 bits, which `_updates_from` also composes
// into a child's mask. No mask (no group args) reads as `ALL_SERVER`.
export function getUpdatesFrom(mask: GroupMask, group?: number) {
  return mask === undefined || mask === ALL_SERVER
    ? UpdatesFrom.Server
    : getGroupReason(mask, group!);
}

// Whether the group is client-sourced (the low mask bit): whatever derives from
// the group then updates from the resumed page.
export function _client_guard(mask: GroupMask, group?: number) {
  return getUpdatesFrom(mask, group) & UpdatesFrom.Client ? 1 : 0;
}

// How a scope's patch reaches its parent's entry.
export interface PatchLink {
  parent: number;
  // A child accessor, or a loop item's index.
  hop: string | [accessor: string, index: number];
  // A flush inside a pending try can only update a live body.
  catches?: 1;
  // A content body's owner (its client `_`) when not the rendering scope.
  owner?: number;
  // The parent's entry key, where not a child entry's.
  key?: string;
}

// The key a scope's patch takes in its parent's.
function linkKey(link: PatchLink) {
  return link.key || PatchKey.Child + (link.hop as string);
}

// A patch template's document render: structure tracks unpatched context.
export class PatchPageState extends State {
  // A shell is requested (false) until the response ships it (true).
  shells?: Map<string, boolean>;
  shellsChanged = false;

  ids: IdPath = {
    path: [],
    depth: 0,
    addresses: ["s" + this.$global.runtimeId + this.$global.renderId],
    built: 1,
  };
  // A patch page's render data names the server's build, which its patch
  // requests lead with, so even a page with nothing to resume writes it.
  override needsWalkerRuntime = true;
  // Each flush walks what it wrote: a patch pairs through the walked links,
  // and the client walks only from a script, where the parser is.
  override serializeFlush(boundary: Boundary) {
    super.serializeFlush(boundary);
    this.walkOnNextFlush = true;
  }

  // A request never replaces a shell the page already holds.
  recordShell(id: string, held: boolean) {
    if (!rawShells[id]) return;
    const shells = (this.shells ??= new Map());
    if (held ? shells.get(id) : shells.has(id)) return;
    shells.set(id, held);
    return (this.shellsChanged = true);
  }

  // A document can reach a catch after the first script has run.
  override joinFlush(html: string, scripts: string, pending: number) {
    if (this.shellsChanged) {
      scripts +=
        ";" +
        this.runtimePrefix +
        "." +
        RenderDataProp.HeldShells +
        '=";' +
        encodeShellToken(this.shells!) +
        '"';
      this.shellsChanged = false;
    }
    return super.joinFlush(html, scripts, pending);
  }

  // The render's data names the build this document came from (`setPatchBuild`).
  override runtimeScript() {
    return (
      super.runtimeScript() +
      "." +
      RenderDataProp.PatchBuild +
      '="' +
      patchBuild +
      '"'
    );
  }

  // Content rendering later keeps the hops it was called under, and rebuilds
  // their addresses from the root.
  override captureContext(chunk: Chunk) {
    const { path, depth, addresses } = (chunk.context?.[kIdPath] ??
      this.ids) as IdPath;
    chunk.context = {
      ...chunk.context,
      [kIdPath]: {
        path: path.slice(0, depth * 2),
        depth,
        addresses: [addresses[0]],
        built: 1,
      },
    };
  }

  // A try outside unpatched structure keeps its marks, which patches pair
  // through whether it shows its body or its `@catch`.
  override keepsTryMarks(chunk: Chunk, resumeWrites: number) {
    return !inUnpatched() || super.keepsTryMarks(chunk, resumeWrites);
  }
}

// A patch's `$global` values keep undefined-valued keys (they overwrite, where a resume
// elides) but not the nonce: the document's CSP decides the live page's.
export function getPatchGlobal($global: Record<string, unknown>) {
  const serializedGlobals = $global.serializedGlobals as
    | string[]
    | Record<string, boolean>
    | undefined;

  if (!serializedGlobals) return 0;

  let filtered: 0 | Record<string, unknown> = 0;
  const add = (key: string) => {
    if (key !== "cspNonce") (filtered ||= {})[key] = $global[key];
  };

  if (Array.isArray(serializedGlobals)) {
    for (const key of serializedGlobals) add(key);
  } else {
    for (const key in serializedGlobals) {
      if (serializedGlobals[key]) add(key);
    }
  }

  return filtered;
}

// The nonce a `<script>` or `<style>` spread injects: none in a patch render,
// whose request nonce the live page's CSP does not allow (it keeps its own).
export function _patch_nonce() {
  const state = getState();
  return state instanceof PatchRenderState ? undefined : state.$global.cspNonce;
}

// Only a shell the server has rides an entry (a missing one rejects the patch), shipped
// once per response unless held or empty, with the shells its setup builds from.
export function shipShell(
  state: PatchRenderState,
  shellId: string | 0 | undefined,
  ref?: boolean,
) {
  if (shellId && shellId in rawShells) {
    if (state.recordShell(shellId, true)) {
      // One shell ships bare; a second opens a list (`[…]`) that `addResumes` closes.
      const shells = state.pendingShells;
      state.pendingShells =
        (shells && (shells[0] === "[" ? shells : "[" + shells) + ",") +
        quotedShell(shellId, ref);
      for (const id of setupShells[shellId]) shipShell(state, id);
    }
    return shellId;
  }
}

// Serialize guards stay unset so the compiled resume payload drops at the
// source: a flush carries only patch fills.
export class PatchRenderState extends PatchPageState {
  post = false;
  // Rejections of the server's copies of promises the client settles: a `<try>` catching
  // one writes `0` for its `@catch`, which only a page that caught it keeps.
  public settledRejections?: Set<unknown>;
  public pendingShells = "";
  // The body opens with the build, which the page checks before any flush.
  public build = patchBuild + "\n";
  override serializer = new PatchSerializerState();
  // The flush's merge tree of patches by scope; `joinFlush` drops it.
  patchTree?: Record<number, Record<string, unknown>>;
  // Every object and array the patch writers built for the flush's tree.
  patchTreeNodes?: Set<object>;
  // The lazy templates first named since the last flush that wrote (all named
  // are `readyIds`): the next flush that writes applies once all are resident.
  patchFlushReadyIds?: Set<string>;
  // How a scope hangs off its parent: a reference's path from the root walks
  // these, and a scope writing after its parent's entry re-links through one.
  patchLinks: Record<number, PatchLink> = {};
  // Content ids a consumer renders as a client branch, each with the highest owner scope of an
  // instance.
  clientBranches?: Map<string, number>;
  // The scope of the last `<await>` left pending whose body may keep content made
  // before it: ids follow render order, so it is in an asking scope's render unless lower.
  pendingAwaitScopeId = 0;
  // Each setup envelope's ids.
  setupIds?: Map<object, Set<string>>;
  // The branches linked into their parent's setup: only the flush creating the
  // parent applies it, so a later flush links them as children.
  setupLinks?: Set<number>;
  // The functions with filled references this render registered (`_bind_resume`).
  filledReferenceFns?: Set<WeakKey>;
  // The boundary's pending count before the flush serialized.
  count = 0;
  // Output held for the async values its serializing found.
  held = "";

  // Nothing ever resumes a patch render's output, so resume writes stop at the
  // canonical scope (server reads); patch data goes through `writePatchEntry`.
  override queueScope() {}

  override queuePassiveScope() {}

  // A paired scope keeps its effects; a created one gets its shell's (or the
  // composing shell's) and those its entries mount.
  override queueEffect() {}

  // A pending patch must not stringify until its flush is emitted: the same
  // patch objects keep receiving later writes.
  override serializeFlush(boundary: Boundary) {
    this.count = boundary.count;
    if (!boundary.count) super.serializeFlush(boundary);
  }

  constructor($global: State["$global"]) {
    super($global);
    this.hasWalkerRuntime = true;
    this.hasWrittenReady = true;
    // The live page keeps its serialized globals; a flush never re-ships them.
    this.hasWrittenGlobals = true;
  }

  // The client evaluates and applies each line as one expression.
  override joinFlush(_html: string, scripts: string, pending: number) {
    let out = this.held + this.build + (scripts ? scripts + "\n" : "");
    this.build = "";
    if (MARKO_DEBUG && this.pendingShells) {
      throw new Error(
        "Invalid patch state, a shell was shipped with nothing to resume in its chunk.",
      );
    }
    if (!pending && this.shellsChanged) {
      out += ";" + encodeShellToken(this.shells!) + "\n";
    }
    this.patchTree =
      this.patchTreeNodes =
      this.setupIds =
      this.setupLinks =
        undefined;
    // Serializing at the write first saw these values: those already settled (a
    // resolved promise) join this write, which the stream's next tick sends.
    if (pending > this.count) {
      this.held = out;
      const { boundary } = this.serializer;
      boundary.startAsync();
      Promise.resolve(boundary).then(endBoundaryAsync);
      return "";
    }
    this.held = "";
    return out;
  }

  // Each item is a line applied before the next evaluates: shells ahead of the tree
  // that may name them, the first led by the lazy modules it waits for (`_a,_b,{…}`).
  override addResumes(channel: Channel, resumes: string) {
    if (!resumes) return;
    // The client reads a leading id (or a debug id's string) as a module to
    // wait for, so no item may start like one.
    if (MARKO_DEBUG && !"{[(".includes(resumes[0])) {
      throw new Error(
        `Invalid patch state, a flush starts with "${resumes[0]}".`,
      );
    }
    if (channel.resumes) {
      channel.resumes += "\n" + resumes;
    } else {
      let ready = "";
      // An optimized id ships as its template id (the client restores the
      // `_`); a debug id is a path, so it ships as a string.
      for (const id of this.patchFlushReadyIds || []) {
        ready += (MARKO_DEBUG ? JSON.stringify(id) : id.slice(1)) + ",";
      }
      channel.resumes =
        ready +
        (this.pendingShells &&
          this.pendingShells + (this.pendingShells[0] === "[" ? "]\n" : "\n")) +
        resumes;
      this.pendingShells = "";
      this.patchFlushReadyIds = undefined;
    }
  }

  // A flush line is the bare item, not the document's resume array.
  override resumeScript(resumes: string) {
    return resumes;
  }

  override walkScript() {
    return "";
  }

  // A patch applies to an already resumed page, so nothing ever resumes its
  // output — and shipped shell markup must match the client template.
  override mark() {
    return "";
  }
}

function endBoundaryAsync(boundary: Boundary) {
  boundary.endAsync();
}

export function linkBranch(
  state: PatchRenderState,
  scopeId: number,
  accessor: Accessor,
  branchId: number,
  catches?: 1,
  ownerScopeId?: number,
  setup?: boolean,
  key?: string,
) {
  // The id a pairing peeks is its own: no other branch has linked or opened it.
  state.patchLinks[branchId] = {
    parent: scopeId,
    hop: AccessorPrefix.BranchScopes + accessor,
    catches,
    owner: ownerScopeId,
    key,
  };
  if (setup) (state.setupLinks ||= new Set()).add(branchId);
}

// A read a patch fills needs no subscription; one in unpatched structure or
// `unfilled` (effects, state-mixed reads, client-sourced params) subscribes.
export function _fill_global_subscribe(
  id: string,
  scopeId: number,
  unfilled?: 0 | 1,
) {
  if (!unfilled && !inUnpatched()) return;
  const state = getState();
  if (!(state instanceof PatchRenderState)) {
    // The scope subscribes on resume, as a late closure subscriber does.
    _script(scopeId, id);
  } else if (!unfilled) {
    // A patch writes in unpatched structure only where it creates it (a `@catch`, which no
    // later patch pairs): a filled read subscribes by a setup id, an unfilled one as it renders.
    addSetupId(state, scopeId, id);
  }
}

// On when no patch fills the group here: client-sourced, or read in unpatched structure
// (on a page, the mask).
export function _unfilled_if(mask?: GroupMask, group?: number) {
  const updatesFrom = getUpdatesFrom(mask, group);
  return updatesFrom & UpdatesFrom.Client || (updatesFrom && inUnpatched())
    ? 1
    : undefined;
}

// A hole's fill: its scope's patch if server-sourced, a created one's setup
// unless client sources set it, else `0`; a page writes html.
export function ensureFills(scopeId: number, mask: GroupMask, group?: number) {
  const state = getState();
  if (!(state instanceof PatchRenderState)) return;
  const updatesFrom = getUpdatesFrom(mask, group);
  if (updatesFrom !== UpdatesFrom.Server && (updatesFrom || !inCreatable()))
    return 0;
  return updatesFrom === UpdatesFrom.Server
    ? ensureScopePatch(state, scopeId)
    : ensurePatchSetup(state, scopeId);
}

// An attribute's, class or style item's, or style property's fill, keyed by its node and
// name: optimized accessors are base-36, so the client splits the key at its first `$`.
export function writeNamedFill(
  fills: Record<string, unknown>,
  kind:
    | typeof PatchKey.Attr
    | typeof PatchKey.AttrClassItem
    | typeof PatchKey.AttrStyleItem
    | typeof PatchKey.Style,
  accessor: Accessor,
  name: string,
  value: unknown,
) {
  fills[kind + accessor + (MARKO_DEBUG ? " " : "$") + name] = value;
}

// On when a patch fills the group here: server-sourced, or constant (`0`, a
// call-site constant) where a fresh scope may need the seed.
export function _filled_guard(mask: GroupMask, group?: number) {
  return isFilledEntry(getUpdatesFrom(mask, group)) ? 1 : 0;
}

// `_filled_guard`'s answer for where a group updates from.
export function isFilledEntry(updatesFrom: number) {
  return updatesFrom === UpdatesFrom.Server || (!updatesFrom && inCreatable());
}

// On where the server alone sources the group: a patch writes its values in
// place; a constant's only seed a created scope.
export function _server_guard(mask: GroupMask, group?: number) {
  return getUpdatesFrom(mask, group) === UpdatesFrom.Server ? 1 : 0;
}

// Page-side group guards (a patch serializes no resume data): any
// contribution, client or server, can change — the group's data serializes.
export function _write_if(mask: GroupMask, group: number) {
  return !(getState() instanceof PatchRenderState) &&
    getUpdatesFrom(mask, group)
    ? 1
    : undefined;
}

export function _write_guard(mask: GroupMask, group: number) {
  return _write_if(mask, group) || 0;
}

// Also links the known child's patch and enters its call site; a `<define>`
// body called below its owner names it in its link, which its page render links.
export function _peek_scope_id(
  scopeId?: number,
  accessor?: Accessor,
  site?: number,
  wiresVar?: 1 | Falsy,
  ownerScopeId?: number,
) {
  const childScopeId = _base_peek_scope_id();
  if (scopeId === undefined) return childScopeId;
  const state = getState();
  pushIdHop(IdHop.Site, MARKO_DEBUG ? [accessor!, site!] : site!);
  if (state instanceof PatchRenderState) {
    const link: PatchLink = (state.patchLinks[childScopeId] = {
      parent: scopeId,
      hop: accessor!,
    });
    if (ownerScopeId) link.owner = ownerScopeId;
    // A created child's tag variable wiring rides its call site's setup, by the child's
    // accessor; `_var` names it, and the client replays a return that precedes it.
    if (wiresVar && inCreatable()) {
      ensurePatchSetup(state, scopeId)[PatchKey.Var + accessor] = undefined;
    }
  }
  return childScopeId;
}

// A known child no slot holds, which no patch pairs: only its call site enters
// the id path, for the `<id>`s it renders, until `_patch_child_end`.
export function _patch_child(site: number, accessor?: Accessor) {
  pushIdHop(IdHop.Site, MARKO_DEBUG ? [accessor!, site] : site);
}

// Where no patch fills its closure, a fresh scope subscribes by its setup (`setup`) or main's resume
// (`Subscribers`), and with `resumes` (its owner ships no set) a page's scope as it resumes.
export function _patch_subscribe(
  scopeId: number,
  subscriberId: string,
  setup?: unknown,
  resumes?: 1,
) {
  const state = getState();
  if (!(state instanceof PatchRenderState)) {
    if (resumes) _base_script(scopeId, subscriberId);
  } else if (inCreatable()) {
    if (setup) {
      addSetupId(state, scopeId, subscriberId);
    } else {
      ensurePatchSetup(state, scopeId)[PatchKey.Subscribers + subscriberId] = 0;
    }
  }
}

// A `<let>`'s fill under its registration id: in place where it is controlled (`change`, its
// handler, is set) and a patch fills its group, else only in a scope its flush creates.
export function _patch_let(
  scopeId: number,
  id: string,
  value: unknown,
  change?: unknown,
  mask?: GroupMask,
  group?: number,
) {
  writeRegisteredFill(
    scopeId,
    id,
    value,
    change && _filled_guard(mask, group) ? undefined : 1,
    mask,
    group,
  );
}

// Writes a registered fill (its registration id) into its scope's patch in a patch render.
export function writeRegisteredFill(
  scopeId: number,
  id: string,
  value: unknown,
  setup?: 1,
  mask?: GroupMask,
  group?: number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    // A seed for a branch no flush creates is dropped before any scan, and a
    // client group's: the client derives it (its initial values, or its own value).
    if (setup && (!inCreatable() || _client_guard(mask, group))) return;
    const bind = bindEntry(state, scopeId, value);
    // Setup entries nest under `s`: the client applies them only to
    // freshly created scopes; only a scope below a branch is created.
    const entries = setup
      ? ensurePatchSetup(state, scopeId, PatchKey.SetupValues)
      : ensureScopePatch(state, scopeId);
    entries[(bind ? PatchKey.BindFill : PatchKey.Fill) + id] = bind || value;
  }
}

// Handler wiring: a scope-bound registration ships as a bind entry, any
// other value rides the creation seeds as a plain write. Returns the handler.
export function _patch_bind<T>(
  scopeId: number,
  key: string,
  value: T,
  mask?: GroupMask,
  group?: number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    // A constant group's handler is a paired scope's already: it goes only where a
    // scope may be created, which a paired one there takes again.
    const updatesFrom = getUpdatesFrom(mask, group);
    if (isFilledEntry(updatesFrom)) {
      const bind = bindEntry(state, scopeId, value);
      // A plain value is a write a created scope takes as a paired one does.
      const entries =
        bind && updatesFrom !== UpdatesFrom.Server
          ? ensurePatchSetup(state, scopeId)
          : ensureScopePatch(state, scopeId);
      const entryKey = bind
        ? PatchKey.Bind + key.slice(PatchKey.Write.length)
        : key;
      entries[entryKey] = bind || value;
    }
  }
  return value;
}

// A registration bound to the site's scope or an owner up its chain ships as its
// id behind a `^` per hop (`^a0`); the serializer writes any other as a reference.
function bindEntry(state: PatchRenderState, scopeId: number, value: unknown) {
  const registered =
    typeof value === "function"
      ? getRegistered(state.serializer, value)
      : undefined;
  const boundId = registered?.scope ? getScopeId(registered.scope) : undefined;
  const up = boundId && findOwnerDepth(state, scopeId, boundId);
  // A function with filled references' owner may be below the scope (a child's `<return>`): up to
  // the scope both reach, then down.
  if (
    up === undefined &&
    boundId &&
    state.filledReferenceFns?.has(value as WeakKey)
  ) {
    const path = findOwnerPath(state, scopeId, boundId);
    return (
      path && [withOwnerHops("^".repeat(path[0]), registered!.id), path[1]]
    );
  }
  if (up !== undefined) {
    const id = withOwnerHops(
      "^".repeat(up),
      shipNamedShell(state, registered!.id),
    );
    // Render-only locals (a loop's values) ride along, as the document's
    // call to the registered factory passes them; a function's ride its reference.
    const locals = registered!.locals?.(state.scope);
    if (!locals) return id;
    if ((value as ServerRenderer)[RendererProp.Id]) {
      // Closure levels reach a patch render only in unpatched structure,
      // where a patch writes no entry: content sends its local values alone.
      if (MARKO_DEBUG && locals.length > 1) {
        throw new Error(
          "A patch sent content with more than one local: an entry inside unpatched structure.",
        );
      }
      return locals[0] ? [id, locals[0]] : id;
    }
  }
}

// A registration's id, shipping the shell it names (`=` first: content with no
// client renderer, built from its shell whatever the page registers under its id).
export function shipNamedShell(state: PatchRenderState, id: string) {
  if (id[0] === "=") shipShell(state, id.slice(1));
  return id;
}

// A registration's id behind the hops to its owner, which the client reads off its
// leading `^`s, so no registration's own id may start with one.
export function withOwnerHops(hops: string, id: string) {
  if (MARKO_DEBUG && id[0] === "^") {
    throw new Error(
      `Registration id "${id}" starts with "^", which a patch reads as an owner hop.`,
    );
  }
  return hops + id;
}

// A patch has no client scope for a function's render-only locals: they ride
// its reference to the owner (`PatchSerializerState.writeScopedRegistration`).
export function _resume_locals<T extends WeakKey>(
  val: T,
  id: string,
  locals: PartialScope,
  ownerScopeId?: number,
): T {
  return getState() instanceof PatchRenderState
    ? _resume_scoped(val, id, ownerScopeId ?? ROOT_SCOPE_ID, () => [locals])
    : _base_resume_locals(val, id, locals, ownerScopeId);
}

// A patched scope write (`1` once in the scope's patch), a created scope's seed
// (`setup`) in its setup envelope.
export function _patch_write(
  scopeId: number,
  key: string,
  value: unknown,
  setup?: 1,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    if (setup && !inCreatable()) return "";
    const bind = bindEntry(state, scopeId, value);
    const entries = setup
      ? ensurePatchSetup(state, scopeId)
      : ensureScopePatch(state, scopeId);
    // A created scope's write (its setup) marks no change, which only a live
    // one runs by; a bind marks only a new function.
    const entryKey =
      bind || setup
        ? (bind ? PatchKey.Bind : PatchKey.Write) +
          key.slice(
            (key.startsWith(PatchKey.MarkedWrite)
              ? PatchKey.MarkedWrite
              : PatchKey.Write
            ).length,
          )
        : key;
    entries[entryKey] = bind || value;
    if (!setup) return 1;
  }
  return "";
}

// An effect, and in a patch render its id in its scope's list (`1`, or `2` queued), whose
// reads its registration names, unless its intersection's render entry runs it by `reads` (`1`).
export function _script(
  scopeId: number,
  registryId: string,
  markerGuard?: number,
  entry?: 0 | 1 | 2,
  reads?: EntryReads,
  renderId?: string,
  mask?: GroupMask,
  group?: number,
) {
  if (renderId && _patch_render(scopeId, renderId, reads, mask, group))
    return 1;
  _base_script(scopeId, registryId, markerGuard);
  const state = getState();
  if (entry && state instanceof PatchRenderState) {
    const patch = ensureScopePatch(state, scopeId);
    const key = entry > 1 ? PatchKey.QueuedEffect : PatchKey.Effect;
    patch[key] = patch[key] ? patch[key] + " " + registryId : registryId;
  }
}

// A registered render: a created scope's setup where the client contributes `group`, or,
// with `reads`, an entry where `group` mixes, run once those writes are in (`1` if written).
export function _patch_render(
  scopeId: number,
  registryId: string,
  reads?: EntryReads,
  mask?: GroupMask,
  group?: number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    const updatesFrom =
      group === undefined
        ? UpdatesFrom.Client | UpdatesFrom.Server
        : getUpdatesFrom(mask, group);
    if (
      reads !== undefined &&
      updatesFrom === (UpdatesFrom.Client | UpdatesFrom.Server)
    ) {
      writePatchEntry(
        state,
        scopeId,
        PatchKey.Render + registryId,
        reads || "",
      );
      return 1;
    }
    if (updatesFrom & UpdatesFrom.Client && inCreatable()) {
      addSetupId(state, scopeId, registryId);
    }
  }
  return 0;
}

// A closure the owner's change re-runs in its subscribed scopes, once the writes it
// depends on are in.
export function _patch_subscribers(
  scopeId: number,
  id: string,
  reads: EntryReads,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    writePatchEntry(state, scopeId, PatchKey.Subscribers + id, reads || "");
  }
}

// What an entry depends on: its reads joined, or none (falsy).
type EntryReads = string | Falsy;

// A function with filled references: its registration names them (`patches/marked-bind`),
// and a patch render binds it by the path to its owner.
export function _bind_resume<T extends WeakKey>(
  val: T,
  id: string,
  scopeId: number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    (state.filledReferenceFns ||= new Set()).add(val);
  }
  return _resume_scoped(val, id, scopeId);
}

// A page render's resume payload rides this; a patch carries fills alone.
export function _page_render() {
  return getState() instanceof PatchRenderState ? undefined : 1;
}

// How a scope reaches `ownerId`: owners up to one `ownerId` is below or at, then
// the links down to it (a child's `<return>`).
function findOwnerPath(
  state: PatchRenderState,
  scopeId: number,
  ownerId: number,
) {
  const ups = new Map<number, number>();
  let up = 0;
  for (let cur: number | undefined = scopeId; cur !== undefined; up++) {
    ups.set(cur, up);
    cur = getOwnerId(state, cur);
  }
  const down: PatchLink["hop"][] = [];
  for (let cur: number | undefined = ownerId; cur !== undefined;) {
    const at = ups.get(cur);
    if (at !== undefined) return [at, down.reverse()] as const;
    const link: PatchLink | undefined = state.patchLinks[cur];
    if (!link) return;
    down.push(link.hop);
    cur = link.parent;
  }
}

// How many owners up from a tag's scope `ownerId` is, each the scope's client
// `_` (a content body's owner is where it was defined); none if off the chain.
export function findOwnerDepth(
  state: PatchRenderState,
  scopeId: number,
  ownerId: number,
) {
  let up = 0;
  for (let cur: number | undefined = scopeId; cur !== undefined; up++) {
    if (cur === ownerId) return up;
    cur = getOwnerId(state, cur);
  }
}

// A scope's client `_`: a content body's owner, else its parent; none at the root.
function getOwnerId(state: PatchRenderState, scopeId: number) {
  const link: PatchLink | undefined = state.patchLinks[scopeId];
  return link && (link.owner ?? link.parent);
}

// A flush's scopes are live already (paired) or subscribe as they render
// (created); a patch never records a subscription.
export function _subscribe(
  subscribers: Set<ScopeInternals> | undefined,
  scope: ScopeInternals,
  resumeId?: string | 0,
  markerGuard?: number,
) {
  return getState() instanceof PatchRenderState
    ? scope
    : _base_subscribe(subscribers, scope, resumeId || undefined, markerGuard);
}

// A patch render resumes no scope: it skips main's write and returns nothing,
// so a write's `_scope(…) || fills` writes the patch's fills.
export function _scope(
  scopeId: number,
  partialScope: PartialScope,
  file?: string,
  loc?: string | 0,
  vars?: Parameters<typeof setDebugInfo>[3],
): ScopeInternals | undefined {
  if (!(getState() instanceof PatchRenderState)) {
    // Main's debug `_scope` takes the debug arguments its type leaves out.
    return MARKO_DEBUG
      ? (_base_scope as typeof _scope)(scopeId, partialScope, file, loc, vars)
      : _base_scope(scopeId, partialScope);
  }
}

// Main's builds and counts a scope that a patch render drops.
export function _existing_scope(scopeId: number) {
  return _scope(scopeId, {});
}

// Names the wiring `_peek_scope_id` placed in the call site's setup, under the accessor
// the child's link holds; a dynamic tag's variable has none there (its fill delivers it).
export function _var(
  parentScopeId: number,
  scopeOffsetAccessor: Accessor,
  childScopeId: number,
  registryId: string,
  nodeAccessor?: Accessor,
) {
  _base_var(
    parentScopeId,
    scopeOffsetAccessor,
    childScopeId,
    registryId,
    nodeAccessor,
  );
  const state = getState();
  if (state instanceof PatchRenderState) {
    const setup = peekScopePatch(state, parentScopeId)?.[PatchKey.Setup] as
      | Record<string, unknown>
      | undefined;
    const link: PatchLink | undefined = state.patchLinks[childScopeId];
    if (setup && link) {
      const key = PatchKey.Var + link.hop;
      if (key in setup) setup[key] = registryId;
    }
  }
}

// A value the client normalizes ships as is, but an object ships as the text
// ordinary rendering makes of it, which serializes, and an array its members so.
export function normalizePatchValue(value: unknown): unknown {
  if (value && typeof value === "object") {
    if (!Array.isArray(value)) return value + "";
    // Copied only where a member changes, so an array several holes share stays shared.
    let normalized: unknown[] | undefined;
    for (let i = value.length; i--;) {
      const item = normalizePatchValue(value[i]);
      if (item !== value[i]) (normalized ||= value.slice())[i] = item;
    }
    return normalized || value;
  }
  return value;
}

// An attribute's value as the page renders it: class and style as their strings,
// `""` for `true`, and none where nothing renders.
export function normalizeAttr(name: string, value: unknown) {
  return name === "class"
    ? toDelimitedString(value, " ", stringifyClassEntry) || undefined
    : name === "style"
      ? toDelimitedString(value, ";", stringifyStyleEntry) || undefined
      : isNotNullishOrFalse(value)
        ? value === true
          ? ""
          : value + ""
        : undefined;
}

// A spread's set as the document's `_attrs` renders it, leaving out what it doesn't render;
// copied only where it differs. A number or `true` ships as is: the client's `_attr` sets it.
export function normalizeAttrsSet(
  data: Record<string, unknown> | undefined,
  tagName: string,
  skip?: Record<string, 1> | 0,
  rendersContent?: boolean,
) {
  let set: Record<string, unknown> | undefined;
  for (const name in data) {
    const value = data[name];
    const handler = isEventHandler(name);
    const normalized =
      (skip && skip[handler ? `on-${getEventType(name)}` : name]) ||
      (name === "content" && !rendersContent && tagName !== "meta")
        ? undefined
        : name === "content" && rendersContent
          ? value
          : handler || controlledAttrNames.test(name)
            ? normalizePatchValue(value)
            : typeof value === "number" || value === true
              ? value
              : normalizeAttr(name, value);
    if (!set && normalized !== value) {
      set = {};
      for (const before in data) {
        if (before === name) break;
        set[before] = data[before];
      }
    }
    if (set) set[name] = normalized;
  }
  return set || data;
}

// What a controllable claiming the set reads by name (`"value" in`), so it ships raw.
const controlledAttrNames = /^(?:checked(?:Value)?|value|open)(?:Change)?$/;
