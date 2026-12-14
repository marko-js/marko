import {
  _el_read_error,
  _hoist_read_error,
  assertValidContent,
} from "../common/errors";
import { classAPIRenderer, hasKeys } from "../common/helpers";
import { PLACEHOLDER_DISMISS_REGISTER_ID } from "../common/meta";
/* eslint-disable @typescript-eslint/no-this-alias */
import { concat, type Opt, push, reduce, toArray } from "../common/opt";
import {
  type $Global,
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ResumeSymbol,
} from "../common/types";
import { RendererProp } from "../common/types";
import { attrAssignment } from "./attrs";
import * as FlushStatus from "./constants/flush-status";
import * as Mark from "./constants/mark";
import * as RuntimeKey from "./constants/runtime-key";
import { _escape, _unescaped } from "./content";
import {
  REORDER_RUNTIME_CODE,
  WALKER_RUNTIME_CODE,
} from "./inlined-runtimes.debug";
import {
  mergePortalMaps,
  mergePortalUndo,
  type PortalOps,
  portalTargetExpr,
  quoteScriptString,
  serializePortalBodyUndo,
  serializePortalOps,
  serializePortalUndo,
} from "./portal";
import {
  K_SCOPE_ID,
  type Locals,
  queueCall,
  registerScoped,
  dropQueuedCall,
  hasMatchingCalls,
  pendingReadyChannel,
  type ScopeFlush,
  type SerializeChannel,
  SerializerState,
  setDebugInfo,
  stringifyScopes,
  takeChannelDeps,
  toAccess,
  toObjectKey,
} from "./serializer";
import type { ServerRenderer } from "./template";

export type PartialScope = Record<Accessor, unknown>;

export interface Channel extends SerializeChannel {
  parent?: Channel;
  resumes: string;
  writeScopes: Record<number, PartialScope>;
  passiveScopes?: Record<number, PartialScope>;
  flushScopes: boolean;
}

export type ScopeInternals = PartialScope & {
  [K_SCOPE_ID]?: number;
};

export let $chunk: Chunk;

export function getChunk(): Chunk | undefined {
  return $chunk;
}

export function withChunk<T>(chunk: Chunk, cb: () => T): T {
  const prev = $chunk;
  $chunk = chunk;
  try {
    return cb();
  } finally {
    $chunk = prev;
  }
}

export function getContext(key: keyof NonNullable<Chunk["context"]>) {
  return $chunk.context?.[key];
}

export function getState(): State {
  return $chunk.boundary.state;
}

// Mirrors `dom/control-flow.ts` › `rendererKey`, which keys owner-bound content by
// its owner too. A native tag has no id and writes no key: the client reads its element.
export function rendererKey(renderer: unknown) {
  return (renderer as ServerRenderer | undefined)?.[RendererProp.Owner] ===
    undefined
    ? (renderer as ServerRenderer | undefined)?.[RendererProp.Id]
    : (renderer as ServerRenderer)[RendererProp.Id] +
        " " +
        (renderer as ServerRenderer)[RendererProp.Owner];
}

export function getScopeId(scope: unknown): number | undefined {
  return (scope as ScopeInternals)[K_SCOPE_ID];
}

export function getScopeById(scopeId: number) {
  return $chunk.boundary.state.scopes.get(scopeId);
}

export function $global() {
  return $chunk.boundary.state.$global;
}

export function _id() {
  const state = $chunk.boundary.state;
  const { $global } = state;
  return (
    "s" + $global.runtimeId + $global.renderId + (state.tagId++).toString(36)
  );
}

export function _scope_id() {
  return $chunk.boundary.state.scopeId++;
}

export function _peek_scope_id() {
  return $chunk.boundary.state.scopeId;
}

const kPendingContexts = Symbol("Pending Contexts");

export function withContext<T>(
  key: PropertyKey,
  value: unknown,
  cb: () => T,
): T;
export function withContext<T, U>(
  key: PropertyKey,
  value: unknown,
  cb: (value: U) => T,
  cbValue: U,
): T;
export function withContext<T, U, V>(
  key: PropertyKey,
  value: unknown,
  cb: (value: U, value2: V) => T,
  cbValue: U,
  cbValue2: V,
): T;
export function withContext<T, U, V>(
  key: PropertyKey,
  value: unknown,
  cb: (value?: U, value2?: V) => T,
  cbValue?: U,
  cbValue2?: V,
): T {
  const ctx = ($chunk.context ||= { [kPendingContexts]: 0 } as any);
  const prev = ctx[key];
  ctx[kPendingContexts]++;
  ctx[key] = value;
  try {
    return cb(cbValue, cbValue2);
  } finally {
    ctx[kPendingContexts]--;
    ctx[key] = prev;
  }
}

export const kBranchId = Symbol("Branch Id");
export const kInPlaceholder = Symbol("In Placeholder");
export const kInPortalBody = Symbol("In Portal Body");
export const kInShow = Symbol("In Show");

export function enterShowContext() {
  const ctx = ($chunk.context ||= { [kPendingContexts]: 0 } as any);
  ctx[kPendingContexts]++;
  ctx[kInShow] = ((ctx[kInShow] as number) || 0) + 1;
}

export function exitShowContext() {
  const ctx = $chunk.context as any;
  ctx[kPendingContexts]--;
  ctx[kInShow]--;
}

const kAsyncContent = Symbol("Async Content");

// Async content under `kAsyncContent`: the owner `visit` an unmarked `<await>` writes
// after its content's `end` chunk once anything in it, or in `parent`'s, resumes.
export interface AsyncContent {
  visit?: string;
  end?: Chunk;
  parent?: AsyncContent;
  resumed?: true;
}

export function isInResumedBranch() {
  return $chunk?.context?.[kBranchId] !== undefined;
}

export function withBranchId<T>(branchId: number, cb: () => T): T;
export function withBranchId<T, U>(
  branchId: number,
  cb: (value: U) => T,
  cbValue: U,
): T;
export function withBranchId<T, U, V>(
  branchId: number,
  cb: (value: U, value2: V) => T,
  cbValue: U,
  cbValue2: V,
): T;
export function withBranchId<T, U, V>(
  branchId: number,
  cb: (value?: U, value2?: V) => T,
  cbValue?: U,
  cbValue2?: V,
): T {
  return withContext(kBranchId, branchId, cb, cbValue, cbValue2);
}

export function withAsyncContent<T, U>(
  async: AsyncContent,
  cb: (value: U) => T,
  value: U,
): T {
  return withContext(kAsyncContent, async, cb, value);
}

export function _html(html: string) {
  $chunk.writeHTML(html);
}

export function writeScript(script: string) {
  $chunk.writeScript(script);
}

// The boundary whose `@catch` may drop what renders now before it streams.
export function catchableBoundary() {
  const { boundary } = $chunk;
  return boundary.withinCatch ? boundary : null;
}

// Whether something written under `written` may not reach the client while what
// renders now does: a boundary only it is in was caught, or still can be.
export function mayDrop(written: Boundary) {
  const { boundary } = $chunk;
  for (
    let cur: Boundary | undefined = written;
    cur && !isWithin(boundary, cur);
    cur = cur.parent
  ) {
    if (cur.aborted || cur.count) return true;
  }
  return false;
}

// Content that resumes apart from its enclosing branch's walk (lazy, async)
// links the scope, unless the section writes a marker the walker places it by.
export function _script(
  scopeId: number,
  registryId: string,
  markerGuard?: number,
) {
  if (
    markerGuard === 0 &&
    ($chunk.channel.readyId || getAsyncContent($chunk))
  ) {
    _resume_branch(scopeId);
  }
  $chunk.boundary.state.queueEffect(scopeId, registryId);
}

export function _trailers(html: string) {
  $chunk.boundary.state.trailerHTML += html;
}

// A value bound to a scope registers for this render alone; one bound to no scope
// (a template, even one first loaded mid-render) for every render, via `register`.
export function _resume_scoped<T extends WeakKey>(
  val: T,
  id: string,
  scopeId: number,
  locals?: Locals,
): T {
  const { state } = $chunk.boundary;
  return registerScoped(
    state.serializer,
    id,
    val,
    scopeWithId(state, scopeId),
    locals,
  );
}

// Registers a function closing over render-only locals (attr tag control flow
// params), written into a dedicated scope with the section scope as its owner.
export function _resume_locals<T extends WeakKey>(
  val: T,
  id: string,
  locals: Record<string, unknown>,
  ownerScopeId?: number,
): T {
  if (ownerScopeId !== undefined) {
    locals[AccessorProp.Owner] = _scope_with_id(ownerScopeId);
  }
  return registerScoped(
    $chunk.boundary.state.serializer,
    id,
    val,
    writeScope(_scope_id(), locals),
  );
}

export function _el(scopeId: number, id: string) {
  return _resume_scoped(() => _el_read_error(), id, scopeId);
}

export function _hoist(scopeId: number, id: string) {
  const getter = () => _hoist_read_error();
  getter[Symbol.iterator] = _hoist_read_error;
  return _resume_scoped(getter, id, scopeId);
}

export function _el_mark(
  scopeId: number,
  accessor: Accessor,
  markerGuard?: number,
) {
  if (markerGuard === 0) return "";

  const { state } = $chunk.boundary;
  state.needsWalkerRuntime = true;
  return state.mark(ResumeSymbol.Node, scopeId + " " + accessor);
}

export function _text_mark(
  scopeId: number,
  accessor: Accessor,
  val: unknown,
  markerGuard?: number,
) {
  return markText(scopeId, accessor, _escape(val), markerGuard);
}

export function _html_mark(
  scopeId: number,
  accessor: Accessor,
  val: unknown,
  markerGuard?: number,
) {
  const html = _unescaped(val);
  // Markup may parse to several nodes, so it is bracketed for resume to claim
  // the whole range; markup-free text is one node and uses the text encoding.
  if (markerGuard === 0 || !~html.indexOf("<")) {
    return markText(scopeId, accessor, html, markerGuard);
  }

  const { state } = $chunk.boundary;
  state.needsWalkerRuntime = true;
  return (
    state.mark(ResumeSymbol.HtmlStart, "") +
    html +
    state.mark(ResumeSymbol.HtmlEnd, scopeId + " " + accessor)
  );
}

// Empty text writes only an `EmptyText` marker for resume to create the node;
// `markerGuard` 2 also separates text from a mergeable preceding text node.
function markText(
  scopeId: number,
  accessor: Accessor,
  text: string,
  markerGuard?: number,
) {
  if (markerGuard === 0) return text;

  const { state } = $chunk.boundary;
  state.needsWalkerRuntime = true;
  return text
    ? (markerGuard === 2 ? "<!>" : "") +
        text +
        state.mark(ResumeSymbol.Node, scopeId + " " + accessor)
    : state.mark(ResumeSymbol.EmptyText, scopeId + " " + accessor);
}

export function _resume_branch(scopeId: number) {
  const branchId = getContext(kBranchId);
  if (branchId !== undefined && branchId !== scopeId) {
    writeScope(scopeId, { [AccessorProp.ClosestBranchId]: branchId });
  }
}

export function _attr_content(
  nodeAccessor: Accessor,
  scopeId: number,
  content: ServerRenderer | undefined,
  markerGuard?: number,
) {
  const shouldResume = markerGuard !== 0;
  if (MARKO_DEBUG) {
    // eslint-disable-next-line no-var
    var value = content;
  }
  // A `<define>` variable or attribute tag holds the content it renders.
  content =
    (content as { content?: ServerRenderer } | undefined)?.content || content;
  if (classAPIRenderer && content) {
    content = classAPIRenderer<ServerRenderer>(content);
  }
  if (MARKO_DEBUG) {
    assertValidContent(value, content);
  }
  const branchId = _peek_scope_id();
  if (content) {
    // The client may swap in another instance of this content, with its own
    // loop values, so the content resumes every input it reads.
    try {
      _set_scope_reason(shouldResume ? ALL_GROUPS : 0);
      if (shouldResume) {
        withBranchId(branchId, content);
      } else {
        content();
      }
    } finally {
      _set_scope_reason(undefined);
    }
  }

  const rendered = _peek_scope_id() !== branchId;
  if (rendered) {
    if (shouldResume) {
      writeScope(scopeId, {
        [AccessorPrefix.BranchScopes + nodeAccessor]: writeScope(branchId, {}),
        [AccessorPrefix.ConditionalRenderer + nodeAccessor]:
          rendererKey(content),
      });
    }
  } else {
    _scope_id();
  }
}

export function _var(
  parentScopeId: number,
  scopeOffsetAccessor: Accessor,
  childScopeId: number,
  registryId: string,
  nodeAccessor?: Accessor,
) {
  writeScopePassive(parentScopeId, { [scopeOffsetAccessor]: _scope_id() });
  // TODO: if the return value is already registered, use that.
  const childScope = writeScopePassive(childScopeId, {
    [AccessorProp.TagVariable]: _resume_scoped({}, registryId, parentScopeId),
  });
  if (nodeAccessor !== undefined) {
    writeScope(parentScopeId, {
      [AccessorPrefix.BranchScopes + nodeAccessor]: childScope,
    });
  }
}

function writeScopePassive(scopeId: number, partialScope: PartialScope) {
  const target = $chunk.channel;
  const scope = _scope_with_id(scopeId);
  Object.assign(scope, partialScope);
  $chunk.boundary.state.queuePassiveScope(target, scopeId, partialScope);
  return scope;
}

let writeScope = (scopeId: number, partialScope: PartialScope) => {
  const { state } = $chunk.boundary;
  const target = $chunk.channel;
  const scope = scopeWithId(state, scopeId);
  state.needsWalkerRuntime = true;
  countResumeWrite($chunk);
  writeAsyncVisits($chunk);
  Object.assign(scope, partialScope);

  state.queueScope(target, scopeId, partialScope);
  return scope;
};

// Module-eval reassignment: must stay immediately after the `let writeScope`
// declaration above.
if (MARKO_DEBUG) {
  writeScope = (
    (writeScope) =>
    (
      scopeId: number,
      partialScope: PartialScope,
      file?: string,
      loc?: string | 0,
      vars?: Parameters<typeof setDebugInfo>[3],
    ) => {
      const scope = writeScope(scopeId, partialScope);
      if (file && loc !== undefined) {
        setDebugInfo(scope, file, loc, vars);
      }
      return scope;
    }
  )(writeScope) as typeof writeScope;
}

export { writeScope as _scope };

// Lets passive props join an existing scope flush without forcing wire data.
export function _existing_scope(scopeId: number) {
  return writeScope(scopeId, {});
}

export function _scope_with_id(scopeId: number) {
  return scopeWithId($chunk.boundary.state, scopeId);
}

function scopeWithId(state: State, scopeId: number) {
  const { scopes } = state;
  let scope = scopes.get(scopeId);
  if (!scope) {
    scopes.set(scopeId, (scope = { [K_SCOPE_ID]: scopeId }));
  }
  return scope;
}

export function _subscribe(
  subscribers: Set<ScopeInternals> | undefined,
  scope: ScopeInternals,
  resumeId?: string,
  markerGuard?: number,
) {
  if (subscribers) {
    const { boundary, channel } = $chunk;
    const { serializer } = boundary.state;
    if (!channel.readyId && !serializer.refs.has(subscribers)) {
      // An unflushed set carries its subscriber in the same payload.
      subscribers.add(scope);
    } else if (resumeId) {
      // Its owner resumes first and the client may change the closure before
      // this arrives, so the subscriber applies that and subscribes on resume.
      _script(scope[K_SCOPE_ID]!, resumeId, markerGuard);
    } else {
      // Flushed or lazy sets add subscribers through their gated channel.
      queueCall(serializer, scope, subscribers, "add", channel);
    }
    // Content a `@catch` may drop takes its subscriptions with it.
    if (boundary.withinCatch) {
      (boundary.subscribed ||= []).push(subscribers, scope, channel);
    }
  }
  return scope;
}

// A reason: two bits per param-reason group at `1 + 2 * group` (the low
// bit says the group serializes), a keyed object of group values, or none.
export type GroupMask = undefined | number | Partial<Record<string, number>>;

// Every group serializes: for a child whose groups the caller cannot see.
// Bit 0 is never a group's, so no encoded mask equals it.
export const ALL_GROUPS = 0x2aaaaaab;

// A group's 2-bit value. A number packs groups 0-14 (a later group makes the
// reason keyed), except the all sentinel, which covers every group.
export function getGroupReason(reason: GroupMask, group: number) {
  return reason === ALL_GROUPS
    ? 1
    : typeof reason === "number"
      ? group < 15
        ? (reason >>> (1 + 2 * group)) & 3
        : 0
      : ((reason as Partial<Record<number, number>>)[group] ?? 0);
}

export function _set_scope_reason(reason: GroupMask) {
  $chunk.boundary.state.scopeReason = reason;
}

export function _scope_reason() {
  const reason = $chunk.boundary.state.scopeReason;
  $chunk.boundary.state.scopeReason = undefined;
  return reason;
}

export function _write_if(reason: GroupMask, group: number) {
  return reason && getGroupReason(reason, group) ? 1 : undefined;
}

export function _write_guard(reason: GroupMask, group: number) {
  return _write_if(reason, group) || 0;
}

export function writeWaitReady(
  readyId: string,
  renderer: ServerRenderer,
  input: unknown,
) {
  const chunk = $chunk;
  const { boundary } = chunk;
  const body = new Chunk(boundary, null, chunk.context, {
    readyId,
    parent: chunk.channel,
    resumes: "",
    writeScopes: {},
    flushScopes: false,
  });
  const bodyEnd = body.render(renderer, input);
  // A throw in the body ends the render around it too, instead of letting it
  // go on past dead content.
  if (boundary.aborted) throw boundary.reason;

  if (body === bodyEnd) {
    chunk.writeHTML(body.html);
    if (body.portalUndo) {
      chunk.portalUndo = concatScripts(chunk.portalUndo, body.portalUndo);
      body.portalUndo = "";
    }
    if (body.portals) {
      chunk.portals = mergePortalMaps(chunk.portals, body.portals);
      body.portals = undefined;
    }
    if (body.portalBodies) {
      chunk.portalBodies = concat(chunk.portalBodies, body.portalBodies);
      body.portalBodies = null;
    }
    body.deferOwnReady();
    chunk.deferredReady = push(chunk.deferredReady, body);
  } else {
    // The remainder of the render continues after the async body in a chunk
    // that restores the parent channel.
    bodyEnd.next = chunk.forkRest(boundary);
    chunk.next = body;
  }
}

// A branch start mark precedes its content but is only decided once that
// content has rendered, so the branch accumulates alone until `applyBranchStart`
// rejoins it. Resume pops a start only for an end carrying branch ids, so an
// unpaired one is consumed by the enclosing branch instead.
export function deferBranchStart(chunk: Chunk) {
  const beforeBranch = chunk.html;
  chunk.html = "";
  return beforeBranch;
}

// Splicing the mark in at a recorded offset would flatten `html` every time.
export function applyBranchStart(
  chunk: Chunk,
  beforeBranch: string,
  rendered: boolean,
) {
  chunk.html =
    beforeBranch +
    (rendered ? chunk.boundary.state.mark(ResumeSymbol.BranchStart, "") : "") +
    chunk.html;
}

// The sections of a caught body are gone, so their closures no longer notify
// them: from a set still to flush directly, else through the set's channel.
function unsubscribe(subscribed: unknown[], serializer: SerializerState) {
  for (let i = 0; i < subscribed.length; i += 3) {
    const subscribers = subscribed[i] as Set<ScopeInternals>;
    const scope = subscribed[i + 1] as ScopeInternals;
    if (!serializer.refs.has(subscribers)) {
      subscribers.delete(scope);
    } else {
      const channel = subscribed[i + 2] as Channel;
      if (!dropQueuedCall(serializer, scope, subscribers, "add", channel)) {
        queueCall(serializer, scope, subscribers, "delete", channel);
      }
    }
  }
}

// Counted up the parent chain so an enclosing `<try>` sees writes from nested
// bodies, including ones reordered out of its own chunk chain.
function countResumeWrite(chunk: Chunk) {
  for (
    let boundary: Boundary | undefined = chunk.boundary;
    boundary;
    boundary = boundary.parent
  ) {
    boundary.resumeWrites++;
  }
}

// Content settling later still owes each enclosing unmarked await its visit.
function writeAsyncVisits(chunk: Chunk) {
  for (
    let async = getAsyncContent(chunk);
    async && !async.resumed;
    async = async.parent
  ) {
    async.resumed = true;
    async.end?.writeHTML(async.visit!);
  }
}

export function getAsyncContent(chunk: Chunk) {
  return chunk.context?.[kAsyncContent] as AsyncContent | undefined;
}

type Mark = Mark.Value;

type RuntimeKey = RuntimeKey.Value;

export class State implements Channel {
  public tagId = 1;
  public scopeId = 1;
  public reorderId = 1;
  public readyGate = 1;
  public hasWrittenGlobals = false;
  public needsWalkerRuntime = false;
  public hasWalkerRuntime = false;
  public hasWrittenReady = false;
  public hasReorderRuntime = false;
  public hasWrittenResume = false;
  public walkOnNextFlush = false;
  public embedState: 0 | 1 | 2 = 0;
  public trailerHTML = "";
  public resumes = "";
  public nonceAttr = "";
  public serializer = new SerializerState();
  public writeReorders: Chunk[] | null = null;
  public heldPortalBodies: Opt<Chunk> = null;
  public scopes = new Map<number, ScopeInternals>();
  // A scope by id, for the locals of registered content once it is sent.
  public scope = (scopeId: number) => scopeWithId(this, scopeId);
  public flushScopes = false;
  public writeScopes: Record<number, PartialScope> = {};
  public readyIds: Set<string> | null = null;
  // Per ready stream, the resume payloads each stream has run once its written
  // batches run: its own count, and each one it waits for.
  public readyPositions: Record<string, Record<string, number>> | null = null;
  public scopeReason: GroupMask;
  public $global: $Global & { renderId: string; runtimeId: string };
  constructor($global: $Global & { renderId: string; runtimeId: string }) {
    this.$global = $global;
    if ($global.cspNonce) {
      this.nonceAttr = " nonce" + attrAssignment($global.cspNonce);
    }
  }

  joinFlush(html: string, scripts: string, pending: number) {
    const { $global, nonceAttr } = this;
    const { __flush__ } = $global;

    if (scripts) {
      html += "<script" + nonceAttr + ">" + scripts + "</script>";
    }

    if (__flush__) {
      $global.__flush__ = undefined;
      html = __flush__($global, html);
    }

    return pending ? html : html + this.trailerHTML;
  }

  walkScript() {
    return this.runtimePrefix + RuntimeKey.Walk + "()";
  }

  // How a flush's resume data joins what its channel holds.
  addResumes(channel: Channel, resumes: string) {
    channel.resumes = concatSequence(channel.resumes, resumes);
  }

  // Each channel only flushes the props it wrote itself; the
  // canonical scope accumulates everything for server side reads.
  queueScope(target: Channel, scopeId: number, partialScope: PartialScope) {
    const pending = target.writeScopes[scopeId];
    if (pending && pending !== partialScope) {
      Object.assign(pending, partialScope);
    } else {
      target.writeScopes[scopeId] = partialScope;
    }
    target.flushScopes = true;
  }

  queuePassiveScope(
    target: Channel,
    scopeId: number,
    partialScope: PartialScope,
  ) {
    const passive = (target.passiveScopes ||= {});
    passive[scopeId] = Object.assign(passive[scopeId] || {}, partialScope);
  }

  queueEffect(scopeId: number, registryId: string) {
    this.needsWalkerRuntime = true;
    $chunk.writeEffect(scopeId, registryId);
  }

  serializeFlush(boundary: Boundary) {
    flushSerializer(boundary, this);
  }

  // Installs the walker runtime and opens this render's data.
  runtimeScript() {
    return (
      WALKER_RUNTIME_CODE +
      '("' +
      this.$global.runtimeId +
      '")("' +
      this.$global.renderId +
      '")'
    );
  }

  // A chunk that renders later keeps the context values set at its position.
  captureContext(chunk: Chunk) {
    if (chunk.context?.[kPendingContexts]) {
      chunk.context = { ...chunk.context, [kPendingContexts]: 0 };
    }
  }

  // Custom and dynamic tags hide from analysis whether a try's body resumes, so
  // its render decides: an async or resumable body keeps its marks.
  keepsTryMarks(chunk: Chunk, resumeWrites: number) {
    return chunk !== $chunk || chunk.boundary.resumeWrites !== resumeWrites;
  }

  resumeScript(resumes: string) {
    if (this.hasWrittenResume) {
      return this.runtimePrefix + RuntimeKey.Resume + ".push(" + resumes + ")";
    }
    this.hasWrittenResume = true;
    return this.runtimePrefix + RuntimeKey.Resume + "=[" + resumes + "]";
  }

  get runtimePrefix() {
    const { $global } = this;
    return $global.runtimeId + "." + $global.renderId;
  }

  get commentPrefix() {
    const { $global } = this;
    return $global.runtimeId + $global.renderId;
  }

  reorder(chunk: Chunk) {
    if (this.writeReorders) {
      this.writeReorders.push(chunk);
    } else {
      this.needsWalkerRuntime = true;
      this.writeReorders = [chunk];
    }
  }

  readyScript(id: string, resumes: string) {
    const readyKey = toObjectKey(id);
    if (this.readyIds?.has(id)) {
      return this.readyAccess(readyKey) + ".push(" + resumes + ")";
    }

    (this.readyIds ||= new Set()).add(id);
    if (this.hasWrittenReady) {
      return this.readyAccess(readyKey) + "=[" + resumes + "]";
    }

    this.hasWrittenReady = true;
    return (
      this.runtimePrefix +
      RuntimeKey.Ready +
      "={" +
      readyKey +
      ":[" +
      resumes +
      "]}"
    );
  }

  readyAccess(readyKey: string) {
    return this.runtimePrefix + RuntimeKey.Ready + toAccess(readyKey);
  }

  nextReorderId() {
    const c =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_0123456789";
    let n = this.reorderId++;
    let r = c[n % 54]; // Avoids chars that cannot start a property name.
    for (n = (n / 54) | 0; n; n >>>= 6) {
      r += c[n & 63];
    }

    return r;
  }

  mark(code: ResumeSymbol | Mark, str: string) {
    return "<!--" + this.commentPrefix + code + str + "-->";
  }
}

type FlushStatus = FlushStatus.Value;
export { FlushStatus };

export function NOOP() {}

interface PendingTry {
  id: string;
  boundary: Boundary;
  i: number;
  stateful: boolean;
  removable: boolean;
  hasDeferredOps?: boolean;
  phBodies?: Chunk[];
  bodyPortals?: Chunk[];
}

export class Boundary {
  public onNext = NOOP;
  public count = 0;
  // Scope and effect writes under it, so a `<try>` can tell whether anything
  // inside reaches the client.
  public resumeWrites = 0;
  public state: State;
  public parent?: Boundary;
  public aborted = false;
  public reason: unknown;
  // Closure subscriptions made under it, as set, scope and channel: the only
  // references live scopes hold into its content, undone once it aborts.
  public subscribed?: unknown[];
  // Its reorders whose markers streamed, each queued to stream once settled,
  // or all once it aborts so the reorder around them completes.
  public pendingReorders?: Set<Chunk>;
  // Boundaries nested in it, which abort with it.
  public children?: Boundary[];
  // In a `<try>` body with a `@catch`, which may remove what streamed of it.
  public withinCatch = false;
  public pendingTry?: PendingTry;
  public flushedPortals?: Set<string>;
  public flushedPortalBodies?: string[];
  constructor(state: State, signal?: AbortSignal, parent?: Boundary) {
    this.state = state;
    this.parent = parent;
    if (parent) {
      this.withinCatch = parent.withinCatch;
      if (parent.aborted) {
        this.abort(parent.reason);
      } else {
        (parent.children ||= []).push(this);
      }
    } else if (signal) {
      if (signal.aborted) {
        this.abort(signal.reason);
      } else {
        signal.addEventListener("abort", this);
      }
    }
  }

  abort(reason: unknown) {
    if (this.aborted) return;
    const { state } = this;
    this.aborted = true;
    this.reason = reason;
    if (this.subscribed) unsubscribe(this.subscribed, state.serializer);
    if (this.pendingReorders) {
      for (const reorder of this.pendingReorders) state.reorder(reorder);
      this.pendingReorders = undefined;
    }
    this.count = 0;
    // Content under it is told apart by this throwaway State from here on.
    this.state = new State(state.$global);
    // Nested boundaries abort first, so what is pending under them is queued
    // and told apart before handling this abort can flush.
    if (this.children) {
      for (const child of this.children) child.abort(reason);
    }
    this.onNext();
  }

  // Listens on the signal it was created with, so a settled render can detach.
  handleEvent(event: Event) {
    this.abort((event.target as AbortSignal).reason);
  }

  flush() {
    if (!this.aborted) {
      this.state.serializeFlush(this);
    }

    return this.count
      ? FlushStatus.continue
      : this.aborted
        ? FlushStatus.aborted
        : FlushStatus.complete;
  }

  startAsync() {
    if (!this.aborted) {
      this.count++;
    }
  }

  endAsync() {
    if (!this.aborted) {
      if (MARKO_DEBUG && !this.count) {
        throw new Error("A boundary ended more async work than it started.");
      }
      this.count--;
      this.onNext();
    }
  }
}

export class Chunk {
  public html = "";
  public scripts = "";
  public effects = "";
  public lastEffect = "";
  public async = false;
  public consumed = false;
  public reorderId: string | null = null;
  declare portalGuard?: string;
  declare portalEntry?: PortalOps;
  declare portalWalk?: boolean;
  public portalTarget: string | null = null;
  public portalUndo = "";
  public portals: Map<string, PortalOps> | undefined = undefined;
  public portalBodies: Opt<Chunk> = null;
  // The branch its reorder's content joins when its id does not name it: a
  // `@catch`'s try branch, or the branch around a hole in another reorder.
  public reorderBranch = 0;
  // The try branch id of a `@catch` reorder replacing a `<try>` with a stateful placeholder.
  public phBranchId = 0;
  // The pending `<try>` whose `@placeholder` this reorder chunk completes.
  public ownTry: PendingTry | null = null;
  public deferredReady: Opt<Chunk> = null;
  // Effects held for the in-order content this chunk heads, in stream order, on
  // chunks of the boundary each came from, so a `@catch` drops only its own.
  public heldEffects: Opt<Chunk> = null;
  // A reorder whose end marker this chunk writes, queued once the marker streams
  // so the client always walks the marker before the reorder that replaces it.
  public deferredReorder: Chunk | null = null;
  // The pending `<try>` body after this chunk, which its `@catch` may replace,
  // until the stream reaches it and writes the markers around it.
  public catchRange: { id: string; end: Chunk } | null = null;
  public placeholder: {
    body: Chunk;
    render: () => void;
    branchId: number;
    scopeId: number;
    // Reserved ahead of the body for the placeholder's own branch.
    placeholderBranchId: number;
    removable: boolean;
  } | null = null;
  public boundary: Boundary;
  public next: Chunk | null;
  public context: Record<string | symbol, unknown> | null;
  public channel: Channel;
  constructor(
    boundary: Boundary,
    next: Chunk | null,
    context: Record<string | symbol, unknown> | null,
    channel: Channel,
  ) {
    this.boundary = boundary;
    this.next = next;
    this.context = context;
    this.channel = channel;
  }

  fork(boundary: Boundary, next: Chunk | null) {
    return new Chunk(boundary, next, this.context, this.channel);
  }

  // The rest of the render continues in a fork, ahead of what followed.
  forkRest(boundary: Boundary) {
    return ($chunk = this.fork(boundary, this.next));
  }

  writeHTML(html: string) {
    this.html += html;
  }

  writeEffect(scopeId: number, registryId: string) {
    countResumeWrite(this);
    writeAsyncVisits(this);
    if (this.lastEffect === registryId) {
      this.effects = concatEffects(this.effects, scopeId + "");
    } else {
      this.lastEffect = registryId;
      this.effects = concatEffects(this.effects, registryId + " " + scopeId);
    }
  }

  writeScript(script: string) {
    this.scripts = concatScripts(this.scripts, script);
  }

  append(chunk: Chunk) {
    this.html += chunk.html;
    this.effects = concatEffects(this.effects, chunk.effects);
    this.scripts = concatScripts(this.scripts, chunk.scripts);
    this.portalUndo = concatScripts(this.portalUndo, chunk.portalUndo);
    chunk.portalUndo = "";
    this.lastEffect = chunk.lastEffect || this.lastEffect;
    this.deferredReady = concat(this.deferredReady, chunk.takeDeferredReady());
    if (chunk.portals) {
      this.portals = mergePortalMaps(this.portals, chunk.portals);
      chunk.portals = undefined;
    }
    if (chunk.portalBodies) {
      this.portalBodies = concat(this.portalBodies, chunk.portalBodies);
      chunk.portalBodies = null;
    }
  }

  takeHeldEffects() {
    const { heldEffects } = this;
    this.heldEffects = null;
    return heldEffects;
  }

  takeDeferredReady() {
    const { deferredReady } = this;
    this.deferredReady = null;
    return deferredReady;
  }

  deferOwnReady() {
    if (
      this.channel.readyId &&
      (this.effects || this.scripts || this.channel.flushScopes)
    ) {
      // Own resume data precedes nested lazy content that may reference it.
      const deferred = this.fork(this.boundary, null);
      deferred.effects = this.effects;
      deferred.scripts = this.scripts;
      this.effects = this.scripts = this.lastEffect = "";
      this.deferredReady = concat<Chunk>(deferred, this.deferredReady);
    }
  }
  // Renders the `@placeholder`s the coming pass streams, in stream order, before
  // it folds anything; a `@catch` one fires cuts the chain, so the pass restarts.
  renderPlaceholders(boundary: Boundary) {
    const { state } = boundary;
    restart: for (;;) {
      let reorders: Chunk[] | null | false = null;
      for (let cur: Chunk = this; cur.next && !cur.async; cur = cur.next) {
        if (cur.renderPlaceholder(state)) {
          if (boundary.aborted) return;
          continue restart;
        }
        if (cur.deferredReorder) (reorders ||= []).push(cur.deferredReorder);
        if (cur.portalBodies) {
          reorders = appendOptToArray(reorders, cur.portalBodies);
        }
      }
      if (state.heldPortalBodies) {
        reorders = appendOptToArray(reorders, state.heldPortalBodies);
      }

      // Then the reorders the walk streams, in the order it takes them.
      if (state.writeReorders) {
        for (const reorder of state.writeReorders) {
          if (
            (reorders = renderReorderPlaceholders(reorder, reorders)) === false
          ) {
            if (boundary.aborted) return;
            continue restart;
          }
        }
      }
      for (let i = 0; reorders && i < reorders.length; i++) {
        if (
          (reorders = renderReorderPlaceholders(reorders[i], reorders)) ===
          false
        ) {
          if (boundary.aborted) return;
          continue restart;
        }
      }
      return;
    }
  }

  // Renders a pending body's `@placeholder`, or splices a settled body in its
  // place; returns whether the render aborted.
  renderPlaceholder(state: State) {
    const { placeholder } = this;
    if (!placeholder) return false;
    this.placeholder = null;
    // Nothing of a caught body streams.
    if (this.boundary.aborted) return false;
    // The body is left for the pass that streams it, after the markers written
    // here, so reorders nested in it queue behind its own.
    const { body } = placeholder;
    let end = body;
    while (end.next && !end.async) end = end.next;

    if (!end.async) {
      end.next = this.next;
      this.next = body;
      return false;
    }

    const { branchId, scopeId, placeholderBranchId } = placeholder;
    const reorderId = (body.reorderId = branchId + "");
    this.writeHTML(state.mark(Mark.Placeholder, reorderId));
    const { effects } = this;
    const prevPortals = this.portals;
    const prevPortalBodies = this.portalBodies;
    this.portals = undefined;
    this.portalBodies = null;
    const placeholderPortalCtx = {
      branchId: placeholderBranchId,
      dyn: false,
      removable: placeholder.removable,
    };
    const beforeBranch = deferBranchStart(this);
    if (
      this.render(() =>
        withContext(kInPlaceholder, placeholderPortalCtx, () =>
          withBranchId(placeholderBranchId, placeholder.render),
        ),
      ) !== this
    ) {
      // TODO: eventually this should be allowed.
      // Once it's allowed we'll need check if placeholder needs to be disposed once body complete.
      this.boundary.abort(
        MARKO_DEBUG
          ? new Error("An @placeholder cannot contain async content.")
          : new Error(),
      );
    }
    // An abort here fires the `@catch` that takes this chunk's place, or ends
    // the render.
    if (this.boundary.aborted) return true;
    let placeholderUndoPortals = mergePortalUndo(undefined, this.portals);
    this.portals = mergePortalMaps(prevPortals, this.portals);
    const placeholderBodies = this.portalBodies;
    this.portalBodies = concat(prevPortalBodies, placeholderBodies);
    let placeholderBodyIds: string[] | undefined;
    let trackedBodies: Chunk[] | undefined;
    if (placeholderBodies) {
      trackedBodies = [];
      const markPlaceholderBody = (portalChunk: Chunk) => {
        trackedBodies!.push(portalChunk);
        const pid = state.nextReorderId();
        portalChunk.html = state.mark(Mark.Placeholder, pid) + portalChunk.html;
        let tail = portalChunk;
        for (;;) {
          if (tail.portals) {
            placeholderUndoPortals = mergePortalUndo(
              placeholderUndoPortals,
              tail.portals,
            );
          }
          if (tail.portalBodies) {
            for (const nested of toArray(tail.portalBodies)) {
              markPlaceholderBody(nested);
            }
          }
          if (!tail.next) break;
          tail = tail.next;
        }
        tail.writeHTML(state.mark(Mark.PlaceholderEnd, pid));
        (placeholderBodyIds ||= []).push(pid);
      };
      for (const portalChunk of toArray(placeholderBodies)) {
        markPlaceholderBody(portalChunk);
      }
    }
    if (
      placeholderPortalCtx.dyn ||
      placeholderUndoPortals ||
      placeholderBodyIds
    ) {
      body.portalUndo = concatScripts(
        body.portalUndo,
        concatScripts(
          serializePortalUndo(
            placeholderUndoPortals,
            state.runtimePrefix,
            placeholderPortalCtx.dyn ? reorderId : undefined,
          ),
          placeholderBodyIds
            ? serializePortalBodyUndo(state.runtimePrefix, placeholderBodyIds)
            : "",
        ),
      );
    }
    // A placeholder with effects is a branch like the body: live while the body
    // streams, destroyed when the reorder swaps it in.
    const stateful = this.effects !== effects;
    const pendingTry: PendingTry = {
      id: reorderId,
      boundary: body.boundary,
      i: 1,
      stateful,
      removable: placeholder.removable,
      phBodies: trackedBodies,
    };
    body.ownTry = body.boundary.pendingTry = pendingTry;
    applyBranchStart(this, beforeBranch, stateful);
    if (stateful) {
      this.render(writeScope, branchId, {
        [AccessorProp.PlaceholderBranch]: scopeWithId(
          state,
          placeholderBranchId,
        ),
      });
      this.writeHTML(
        state.mark(
          ResumeSymbol.BranchEnd,
          scopeId +
            " " +
            (AccessorProp.PlaceholderBranch + branchId) +
            " " +
            placeholderBranchId,
        ),
      );
      // The body's flush ends the placeholder's life on the client.
      dismissChunk(end, body).writeEffect(
        branchId,
        PLACEHOLDER_DISMISS_REGISTER_ID,
      );
    }
    this.writeHTML(state.mark(Mark.PlaceholderEnd, reorderId));
    this.deferredReorder = body;
    return false;
  }

  // Writes the markers its `@catch` replaces around the pending body after it,
  // once the stream reaches it.
  markCatchRange() {
    const { catchRange } = this;
    if (catchRange) {
      const { state } = this.boundary;
      this.catchRange = null;
      this.writeHTML(state.mark(Mark.Placeholder, catchRange.id));
      catchRange.end.writeHTML(state.mark(Mark.PlaceholderEnd, catchRange.id));
    }
  }

  // Queued once the markers it replaces stream.
  queueDeferredReorder() {
    const { deferredReorder } = this;
    if (deferredReorder) {
      this.deferredReorder = null;
      deferredReorder.boundary.state.reorder(deferredReorder);
    }
  }

  // Takes the render's root boundary, as `flush` does: the head may be in a
  // `<try>` body, whose boundary a `@catch` leaves with a throwaway State.
  consume(boundary: Boundary) {
    this.renderPlaceholders(boundary);
    let cur: Chunk = this;
    let html = "";
    let effects = "";
    let scripts = "";
    let portalUndo = "";
    let portals: Map<string, PortalOps> | undefined;
    let portalBodies: Opt<Chunk> = null;
    // The chunk ending the effects of one boundary that `effects` holds.
    let effectsEnd: Chunk | undefined;
    let heldEffects = this.heldEffects;
    let deferredReady: Opt<Chunk>;
    this.heldEffects = null;
    // Lazy content heading the stream, pending again or not, held its earlier
    // effects apart; its own data still goes ahead of the content nested in it.
    if (this.channel.readyId && this.effects) followHeldEffects(this);

    while (cur.next && !cur.async) {
      cur.markCatchRange();
      cur.queueDeferredReorder();
      html += cur.html;
      if (cur.channel.readyId) {
        deferredReady = push(deferredReady, cur);
      } else {
        if (cur.effects) {
          if (effectsEnd && effectsEnd.boundary !== cur.boundary) {
            heldEffects = holdEffectsOn(heldEffects, effectsEnd, effects);
            effects = "";
          }
          effectsEnd = cur;
          effects = concatEffects(effects, cur.effects);
        }
        scripts = concatScripts(scripts, cur.scripts);
      }
      if (cur.portalUndo) {
        portalUndo = concatScripts(portalUndo, cur.portalUndo);
        cur.portalUndo = "";
      }
      if (cur.portals) {
        if (cur.boundary.withinCatch) {
          recordFlushedPortals(cur.boundary, cur.portals);
        }
        portals = mergePortalMaps(portals, cur.portals);
        cur.portals = undefined;
      }
      if (cur.portalBodies) {
        portalBodies = concat(portalBodies, cur.portalBodies);
        cur.portalBodies = null;
      }
      deferredReady = concat(deferredReady, cur.takeDeferredReady());
      cur.consumed = true;
      cur = cur.next;
    }

    cur.deferOwnReady();
    if (effects) {
      if (cur.channel.readyId) {
        // Lazy content never takes the page's effects.
        heldEffects = holdEffectsOn(heldEffects, effectsEnd!, effects);
      } else if (effectsEnd!.boundary !== cur.boundary) {
        // A `@catch` that cuts this chunk keeps what came before its body. Ids
        // compress across them only into a body that drops with them.
        heldEffects = holdEffectsOn(heldEffects, effectsEnd!, effects);
        if (isWithin(cur.boundary, effectsEnd!.boundary)) {
          cur.lastEffect ||= effectsEnd!.lastEffect;
        }
      } else {
        cur.effects = concatEffects(effects, cur.effects);
        cur.lastEffect ||= effectsEnd!.lastEffect;
      }
    }
    cur.heldEffects = heldEffects;
    cur.deferredReady = concat(deferredReady, cur.deferredReady);
    cur.html = html + cur.html;
    cur.scripts = concatScripts(scripts, cur.scripts);
    if (portalUndo) {
      cur.portalUndo = concatScripts(portalUndo, cur.portalUndo);
    }
    if (cur.portals && cur.boundary.withinCatch) {
      recordFlushedPortals(cur.boundary, cur.portals);
    }
    if (portals) cur.portals = mergePortalMaps(portals, cur.portals);
    if (portalBodies) {
      cur.portalBodies = concat(portalBodies, cur.portalBodies);
    }
    return cur;
  }

  render(content: () => void): Chunk;
  render<T>(content: (val: T) => void, val: T): Chunk;
  render<T, U>(content: (val: T, val2: U) => void, val: T, val2: U): Chunk;
  render<T, U>(content: (val?: T, val2?: U) => void, val?: T, val2?: U): Chunk {
    const prev = $chunk;
    const prevCtx = MARKO_DEBUG ? this.context : null;
    const prevShow = MARKO_DEBUG ? (prevCtx?.[kInShow] as number) || 0 : 0;
    $chunk = this;
    try {
      content(val, val2);
      return $chunk;
    } catch (err) {
      if (MARKO_DEBUG && prevCtx) {
        const diff = ((prevCtx[kInShow] as number) || 0) - prevShow;
        if (diff) {
          prevCtx[kInShow] = prevShow;
          prevCtx[kPendingContexts] =
            (prevCtx[kPendingContexts] as number) - diff;
        }
      }
      this.boundary.abort(err);
      return this;
    } finally {
      $chunk = prev;
    }
  }

  flushReadyScripts(
    boundary: Boundary,
    reservations?: string[],
    holdEffects?: boolean,
  ) {
    const { channel } = this;
    const { readyId } = channel;
    let scripts = "";
    const held = this.takeDeferredReady();
    if (held) {
      for (const chunk of toArray(held)) {
        // A caught body's lazy content writes nothing.
        if (chunk.boundary.aborted) continue;
        scripts = concatScripts(
          scripts,
          chunk.flushReadyScripts(boundary, reservations, holdEffects),
        );
        // Effects held for in-order content flush with a later pass.
        if (chunk.effects || chunk.deferredReady) {
          this.deferredReady = push(this.deferredReady, chunk);
        }
      }
    }

    if (readyId && !this.async) {
      const { state } = boundary;
      const effects = holdEffects ? "" : this.effects;
      if (effects) flushSerializerGlobals(boundary);
      flushSerializer(boundary, channel);
      const deps = takeChannelDeps(state.serializer);
      const { resumes } = channel;
      const chunkScripts = this.scripts;
      channel.resumes = this.scripts = "";
      if (effects) this.effects = this.lastEffect = "";
      if (resumes || effects) {
        state.needsWalkerRuntime = true;
        const batch = concatSequence(
          readyBatch(state, channel, deps, resumes),
          effects && `"${effects}"`,
        );
        if (reservations) {
          // Main-stream gates reserve ready-batch order until reorders arrive.
          const gate = state.readyGate++;
          reservations.push(state.readyScript(readyId, gate + ""));
          scripts = concatScripts(
            scripts,
            "(b=>b.splice(b.indexOf(" +
              gate +
              "),1," +
              batch +
              "))(" +
              state.readyAccess(toObjectKey(readyId)) +
              ")",
          );
        } else {
          scripts = concatScripts(scripts, state.readyScript(readyId, batch));
        }
      }
      scripts = concatScripts(scripts, chunkScripts);
    }

    return scripts;
  }

  // Takes the render's root boundary: a `<try>` body chunk's own may settle or
  // abort before the async values serialized in its flush do.
  flush(boundary: Boundary) {
    const { state } = boundary;
    const { runtimePrefix } = state;
    let needsWalk = state.walkOnNextFlush;
    if (needsWalk) state.walkOnNextFlush = false;

    // Main-stream scopes the pass wrote (its placeholders) serialize before the
    // ready channels, so a value they share belongs to main, which all may read.
    flushSerializer(boundary, state);
    // Lazy content's effects wait on in-order content like the rest.
    let readyResumeScripts = this.flushReadyScripts(
      boundary,
      undefined,
      this.async,
    );
    // A channel that fails to serialize aborts and stays pending.
    for (
      let channel;
      !boundary.aborted && (channel = pendingReadyChannel(state.serializer));
    ) {
      const resumes = stringifyScopes(state.serializer, [], boundary, channel);
      const deps = takeChannelDeps(state.serializer);
      state.needsWalkerRuntime = true;
      readyResumeScripts = concatScripts(
        readyResumeScripts,
        state.readyScript(
          channel.readyId!,
          readyBatch(state, channel, deps, resumes),
        ),
      );
    }

    if (readyResumeScripts) {
      needsWalk = true;
    }

    // In-order content holds every effect until it completes: its nodes aren't
    // live yet, so nothing on the client may change while it streams.
    const effects = this.async
      ? ""
      : joinHeldEffects(this.takeHeldEffects(), this.effects);
    let { html, scripts } = this;
    if (this.portalUndo) {
      scripts = concatScripts(this.portalUndo, scripts);
      this.portalUndo = "";
    }

    let staticPortals: Chunk[] | null = null;
    const pendingPortalBodies = takePortalBodies(this, state);
    if (pendingPortalBodies) {
      if (this.async) {
        state.heldPortalBodies = concat(
          state.heldPortalBodies,
          pendingPortalBodies,
        );
      } else {
        const useReorder =
          !!state.writeReorders || hasPortalResumeOrAsync(pendingPortalBodies);
        if (useReorder) {
          for (const portalChunk of toArray(pendingPortalBodies)) {
            if (portalChunk.portalTarget && !portalChunk.boundary.aborted) {
              portalChunk.reorderId = state.nextReorderId();
              state.reorder(portalChunk);
            }
          }
        } else {
          staticPortals = toArray(pendingPortalBodies).slice();
        }
      }
    }

    // A reorder streamed before leaves its adoption open until here when the
    // client resumes after both; this content is not the reorder's.
    if (html && state.hasReorderRuntime) {
      html = state.mark(ResumeSymbol.ReorderStart, "") + html;
    }

    if (state.needsWalkerRuntime && !state.hasWalkerRuntime) {
      state.hasWalkerRuntime = true;
      scripts = concatScripts(scripts, state.runtimeScript());
    }

    scripts = concatScripts(scripts, readyResumeScripts);

    if (effects) {
      needsWalk = true;
      flushSerializerGlobals(boundary);
      state.resumes = concatSequence(state.resumes, '"' + effects + '"');
    }

    let reordered = "";
    let portalSeeds = "";

    let needsResumeArray = false;

    if (state.writeReorders) {
      for (const reorderedChunk of state.writeReorders) {
        if (reorderedChunk.portalTarget === "") continue;
        needsWalk = true;

        if (!state.hasReorderRuntime) {
          state.hasReorderRuntime = true;
          scripts = concatScripts(
            scripts,
            REORDER_RUNTIME_CODE + "(" + runtimePrefix + ")",
          );
        }

        const { reorderId, reorderBranch, portalTarget, phBranchId, ownTry } =
          reorderedChunk;
        if (portalTarget) {
          const targetCode =
            (reorderedChunk.portalGuard
              ? reorderedChunk.portalGuard + '?document.createElement("t"):'
              : "") + portalTargetExpr(portalTarget);
          const idAccess = toAccess(reorderId!);
          const branchVal = reorderBranch ? reorderBranch + "" : '""';
          const check = MARKO_DEBUG
            ? `if(!t)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(portalTarget)} did not match any element in the document.`)});`
            : "";
          portalSeeds +=
            `t=${targetCode};${check}` +
            `${runtimePrefix}.l${idAccess}=t.insertBefore(new Text(),t===s.parentNode?p:null);` +
            `${runtimePrefix}.p${idAccess}=f(${branchVal});`;
        }
        // The client adopts what this reorder streams into this branch.
        const rootBranch = reorderBranch || +reorderId!;
        const readyReservations: string[] = [];
        let reorderHTML = "";
        let reorderEffects = "";
        // While in-order content holds them, one boundary's effects at a time.
        let effectsBoundary = reorderedChunk.boundary;
        let reorderScripts = "";
        let reorderPortalUndo = "";
        let reorderPortals: Map<string, PortalOps> | undefined;
        let collectedPortalBodies: Opt<Chunk> = null;
        let hasNestedPortalBodies = false;
        // A caught one streams empty, so the reorder around it still completes.
        let cur: Chunk | null = reorderedChunk.boundary.aborted
          ? null
          : reorderedChunk;
        if (!cur && ownTry?.hasDeferredOps && ownTry.boundary.aborted) {
          ownTry.hasDeferredOps = false;
          scripts = concatScripts(
            scripts,
            `((p=${runtimePrefix}.p${toAccess(ownTry.id)})&&(p.a=1))`,
          );
        }
        let catchPortalUndoId = "";
        if (
          cur &&
          portalTarget &&
          cur.boundary.withinCatch &&
          !cur.context?.[kInPlaceholder]
        ) {
          catchPortalUndoId = state.nextReorderId();
          recordFlushedPortalBody(cur.boundary, catchPortalUndoId);
        }
        reorderedChunk.reorderId = reorderedChunk.portalTarget = null;
        reorderedChunk.phBranchId = 0;
        reorderedChunk.ownTry = null;

        while (cur) {
          cur.markCatchRange();
          cur.queueDeferredReorder();
          cur.deferOwnReady();
          const { next } = cur;
          // Reorder-ready batches fill slots reserved by the main stream.
          const readyResumeScripts = cur.flushReadyScripts(
            boundary,
            readyReservations,
            this.async,
          );
          this.deferredReady = concat(
            this.deferredReady,
            cur.takeDeferredReady(),
          );
          cur.consumed = true;
          reorderHTML += cur.html;
          if (cur.portalUndo) {
            reorderPortalUndo = concatScripts(
              reorderPortalUndo,
              cur.portalUndo,
            );
            cur.portalUndo = "";
          }
          if (cur.portals) {
            if (cur.boundary.withinCatch) {
              recordFlushedPortals(cur.boundary, cur.portals);
            }
            reorderPortals = mergePortalMaps(reorderPortals, cur.portals);
            cur.portals = undefined;
          }
          if (cur.portalBodies) {
            collectedPortalBodies = concat(
              collectedPortalBodies,
              cur.portalBodies,
            );
            cur.portalBodies = null;
          }
          if (this.async && cur.effects && cur.boundary !== effectsBoundary) {
            if (reorderEffects) {
              holdReorderEffects(this, effectsBoundary, reorderEffects);
              reorderEffects = "";
            }
            effectsBoundary = cur.boundary;
          }
          reorderEffects = concatEffects(reorderEffects, cur.effects);
          reorderScripts = concatScripts(
            reorderScripts,
            concatScripts(readyResumeScripts, cur.scripts),
          );

          if (cur.async) {
            reorderHTML += state.mark(
              Mark.ReorderMarker,
              (cur.reorderId = state.nextReorderId()),
            );
            // A hole within a branch the reorder's content opened, which took a
            // later scope id than the reorder's own branch, names it for its content.
            const holeBranch = cur.context?.[kBranchId] as number;
            cur.reorderBranch =
              holeBranch > rootBranch ? holeBranch : reorderBranch;
            if (phBranchId) cur.phBranchId = phBranchId;
            // It queues itself once settled, or once its boundary aborts.
            (cur.boundary.pendingReorders ||= new Set()).add(cur);
            if (ownTry) {
              ownTry.i++;
              cur.ownTry = ownTry;
            }
            cur.html = cur.effects = cur.scripts = cur.lastEffect = "";
            cur.next = null;
          }

          cur = next;
        }

        const enclosingTries: PendingTry[] = [];
        for (
          let b: Boundary | undefined = reorderedChunk.boundary;
          b;
          b = b.parent
        ) {
          if (b.pendingTry && b.pendingTry !== ownTry && b.pendingTry.i > 0) {
            enclosingTries.push(b.pendingTry);
          }
        }

        const ownDone = ownTry ? !--ownTry.i : true;
        // A removed branch parks its local markers off-document. Read the
        // destination before the walker replaces it, and park external ranges
        // with it if the owner disappeared while the response was in flight.
        let cancelled = "";
        if (ownTry?.removable) {
          const key = toAccess(ownTry.id);
          cancelled = runtimePrefix + ".p" + key + ".a";
          if (ownDone && reorderId !== ownTry.id) {
            scripts = concatScripts(
              scripts,
              `${cancelled}=!${runtimePrefix}.l${key}.isConnected`,
            );
          }
        }
        if (ownTry && ownDone) {
          if (ownTry.phBodies) {
            for (const b of ownTry.phBodies) b.portalTarget = "";
          }
          if (ownTry.bodyPortals) {
            for (const b of ownTry.bodyPortals) {
              collectedPortalBodies = push(collectedPortalBodies, b);
            }
            ownTry.bodyPortals = undefined;
          }
        }

        if (collectedPortalBodies) {
          if (ownTry && !ownDone) {
            (ownTry.bodyPortals ||= []).push(...toArray(collectedPortalBodies));
          } else if (enclosingTries.length) {
            (enclosingTries[0].bodyPortals ||= []).push(
              ...toArray(collectedPortalBodies),
            );
          } else if (this.async) {
            state.heldPortalBodies = concat(
              state.heldPortalBodies,
              collectedPortalBodies,
            );
          } else {
            for (const nestedPortal of toArray(collectedPortalBodies)) {
              if (nestedPortal.portalTarget && !nestedPortal.boundary.aborted) {
                hasNestedPortalBodies = true;
                if (cancelled) nestedPortal.portalGuard = cancelled;
                nestedPortal.reorderId = state.nextReorderId();
                state.writeReorders.push(nestedPortal);
              }
            }
          }
        }

        let portalScripts = reorderPortals
          ? serializePortalOps(reorderPortals, runtimePrefix)
          : "";
        if (portalScripts && cancelled)
          portalScripts = `if(!${cancelled}){${portalScripts}}`;
        if (reorderPortalUndo) {
          portalScripts = concatScripts(reorderPortalUndo, portalScripts);
        }
        if (!portalTarget && (reorderPortals || hasNestedPortalBodies)) {
          let dismissScripts = "";
          const addDismiss = (id: string) => {
            dismissScripts = concatScripts(
              dismissScripts,
              serializePortalUndo(undefined, runtimePrefix, id),
            );
          };
          for (const t of enclosingTries) {
            if (t.stateful) addDismiss(t.id);
          }
          if (ownTry?.stateful) {
            addDismiss(ownTry.id);
          } else if (phBranchId) {
            addDismiss(phBranchId + "");
          }
          if (dismissScripts) {
            portalScripts = concatScripts(dismissScripts, portalScripts);
          }
        }
        if (portalScripts && enclosingTries.length) {
          for (let k = enclosingTries.length; k--;) {
            const t = enclosingTries[k];
            t.hasDeferredOps = true;
            const acc = toAccess(t.id);
            portalScripts = `((p=${runtimePrefix}.p${acc},c,f=_=>{${portalScripts}})=>p?.i?(c=p.c,p.c=_=>c()||(p.a?0:f())):p?.a||f())()`;
          }
        }
        if (portalScripts) {
          reorderScripts = concatScripts(portalScripts, reorderScripts);
        }

        if (reorderEffects) {
          if (this.async) {
            holdReorderEffects(this, effectsBoundary, reorderEffects);
          } else {
            needsResumeArray = true;
            reorderScripts = concatScripts(
              reorderScripts,
              '_.push("' + reorderEffects + '")',
            );
          }
        }

        for (const reservation of readyReservations) {
          reordered = concatScripts(reordered, reservation);
        }

        reordered = concatScripts(
          reordered,
          reorderScripts &&
            runtimePrefix +
              RuntimeKey.Scripts +
              toAccess(reorderId!) +
              "=_=>{" +
              reorderScripts +
              "}",
        );

        html +=
          "<t hidden " +
          state.commentPrefix +
          "=" +
          reorderId +
          ">" +
          (!portalTarget && reorderBranch
            ? state.mark(ResumeSymbol.ReorderStart, reorderBranch + "")
            : "") +
          (catchPortalUndoId
            ? state.mark(Mark.Placeholder, catchPortalUndoId)
            : "") +
          reorderHTML +
          (catchPortalUndoId
            ? state.mark(Mark.PlaceholderEnd, catchPortalUndoId)
            : "") +
          "</t>";
      }

      state.writeReorders = null;
    }

    if (portalSeeds) {
      scripts = concatScripts(
        scripts,
        `((s=document.currentScript,p=s,f=(r,o)=>o={i:1,r,c:_=>--o.i},t)=>{for(;p.previousSibling?.hasAttribute?.(${quoteScriptString(state.commentPrefix)});)p=p.previousSibling;${portalSeeds}})()`,
      );
    }

    if (staticPortals) {
      let staticPortalsOps: Map<string, PortalOps> | undefined;
      const targets: string[] = [];
      for (let i = 0; i < staticPortals.length; i++) {
        const portalChunk = staticPortals[i];
        if (!portalChunk.portalTarget || portalChunk.boundary.aborted) continue;
        let bodyHTML = "";
        for (let cur: Chunk | null = portalChunk; cur; cur = cur.next) {
          bodyHTML += cur.html;
          if (cur.portals) {
            staticPortalsOps = mergePortalMaps(staticPortalsOps, cur.portals);
            cur.portals = undefined;
          }
          if (cur.portalBodies) {
            for (const nested of toArray(cur.portalBodies)) {
              staticPortals.push(nested);
            }
            cur.portalBodies = null;
          }
        }
        if (targets[targets.length - 1] !== portalChunk.portalTarget) {
          html += targets.length ? "</t><t hidden>" : "<t hidden>";
          targets.push(portalChunk.portalTarget);
        }
        html += bodyHTML;
      }
      if (staticPortalsOps) {
        scripts = concatScripts(
          scripts,
          serializePortalOps(staticPortalsOps, runtimePrefix),
        );
      }
      const count = targets.length;
      if (count) html += "</t>";
      if (count === 1) {
        const target = targets[0];
        const check = MARKO_DEBUG
          ? `if(!t)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(target)} did not match any element in the document.`)});`
          : "";
        scripts = concatScripts(
          scripts,
          `((s=document.currentScript,p=s.previousSibling,t=${portalTargetExpr(target)})=>{${check}t===s.parentNode?p.replaceWith(...p.childNodes):(t.append(...p.childNodes),p.remove())})()`,
        );
      } else if (count) {
        let calls = "";
        for (const target of targets) {
          calls += MARKO_DEBUG
            ? `m(${portalTargetExpr(target)},${quoteScriptString(target)});`
            : `m(${portalTargetExpr(target)});`;
        }
        const check = MARKO_DEBUG
          ? `if(!t)throw new Error("The \`<portal>\` target "+JSON.stringify(k)+" did not match any element in the document.");`
          : "";
        scripts = concatScripts(
          scripts,
          `((s=document.currentScript,p=s,i=${count},m=(t${MARKO_DEBUG ? ",k" : ""},q=p.nextSibling)=>{${check}t===s.parentNode?p.replaceWith(...p.childNodes):(t.append(...p.childNodes),p.remove());p=q})=>{for(;i--;)p=p.previousSibling;${calls}})()`,
        );
      }
    }

    // A reordered chunk's script pushes its effects into the resume array,
    // so one opens even with nothing to resume yet.
    if (state.resumes || (needsResumeArray && !state.hasWrittenResume)) {
      scripts = concatScripts(scripts, state.resumeScript(state.resumes));
    }

    // Seed body anchors before attributes can invalidate their selectors.
    if (this.portals) {
      scripts = concatScripts(
        scripts,
        serializePortalOps(this.portals, runtimePrefix),
      );
      this.portals = undefined;
    }

    // Reordered scripts follow the resume data they push after.
    scripts = concatScripts(scripts, reordered);

    if (needsWalk) {
      scripts = concatScripts(scripts, state.walkScript());
    }

    this.html = html;
    this.scripts = scripts;
    if (!this.async) this.effects = this.lastEffect = "";
    state.resumes = "";
    return this;
  }

  flushHTML(boundary: Boundary) {
    const { state } = boundary;
    this.flush(boundary);
    const { html, scripts } = this;
    this.html = this.scripts = "";
    return state.joinFlush(html, scripts, boundary.count);
  }
}

// Renders the placeholders of a settled reorder the coming pass streams,
// collecting the reorders it queues in turn; `false` once a render aborted.
function renderReorderPlaceholders(
  reorder: Chunk,
  reorders: Chunk[] | null,
): Chunk[] | null | false {
  if (!reorder.boundary.aborted) {
    for (let cur: Chunk | null = reorder; cur; cur = cur.next) {
      if (cur.renderPlaceholder(reorder.boundary.state)) return false;
      if (cur.deferredReorder) (reorders ||= []).push(cur.deferredReorder);
      if (cur.portalBodies) {
        reorders = appendOptToArray(reorders, cur.portalBodies);
      }
    }
  }
  return reorders;
}

// The body's first pending chunk, or its last when that one sits in a nested
// boundary, whose catch would drop the effect with it.
function dismissChunk(end: Chunk, body: Chunk) {
  if (end.boundary !== body.boundary) while (end.next) end = end.next;
  return end;
}

// Moves a lazy chunk's effects after those it held of its own content, onto
// a chunk that drops only with it.
function followHeldEffects(chunk: Chunk) {
  const held = reduce(chunk.deferredReady, lastHeldOf, chunk);
  if (held !== chunk) {
    held.effects = concatEffects(held.effects, chunk.effects);
    chunk.effects = "";
  }
}

// The later chunk when it is of the same lazy content and boundary.
function lastHeldOf(held: Chunk, cur: Chunk) {
  return cur.channel === held.channel && cur.boundary === held.boundary
    ? cur
    : held;
}

// Holds one boundary's effects on the chunk ending them, after those before.
function holdEffectsOn(heldEffects: Opt<Chunk>, chunk: Chunk, effects: string) {
  chunk.effects = effects;
  return push(heldEffects, chunk);
}

// Whether a boundary is the other or nested in it.
function isWithin(boundary: Boundary | undefined, outer: Boundary) {
  while (boundary && boundary !== outer) boundary = boundary.parent;
  return !!boundary;
}

// Content reordered in while in-order content still streams waits with the
// effects that content holds, after the head's own, by boundary.
function holdReorderEffects(head: Chunk, boundary: Boundary, effects: string) {
  if (!head.channel.readyId) {
    if (head.effects) {
      head.heldEffects = holdEffectsOn(
        head.heldEffects,
        head.fork(head.boundary, null),
        head.effects,
      );
    }
    // The head's later ids can't continue effects held before these.
    head.effects = head.lastEffect = "";
  }
  head.heldEffects = holdEffectsOn(
    head.heldEffects,
    head.fork(boundary, null),
    effects,
  );
}

// The held effects in stream order, without those of caught bodies.
export function joinHeldEffects(heldEffects: Opt<Chunk>, effects: string) {
  return concatEffects(reduce(heldEffects, joinUncaught, ""), effects);
}

function joinUncaught(joined: string, held: Chunk) {
  return held.boundary.aborted ? joined : concatEffects(joined, held.effects);
}

function flushSerializer(boundary: Boundary, channel: Channel) {
  const { state } = boundary;
  const { serializer } = state;
  const pending = hasMatchingCalls(serializer, channel.readyId);
  if (channel.flushScopes || pending) {
    const { writeScopes, passiveScopes } = channel;
    const flushes: ScopeFlush[] = [];

    if (passiveScopes) {
      // Passive props ride along with scopes this state is flushing anyway.
      for (const key in passiveScopes) {
        const props = writeScopes[key as unknown as number];
        if (props) {
          writeScopes[key as unknown as number] = Object.assign(
            passiveScopes[key as unknown as number],
            props,
          );
          delete passiveScopes[key as unknown as number];
        }
      }
    }

    if (!channel.readyId) {
      const globals = takeGlobalScope(state);
      if (globals) flushes.push(globals);
    }

    for (const key in writeScopes) {
      const scopeId = +key;
      const props = writeScopes[scopeId];
      // Only props written by this state are transmitted; scopes that were
      // merely referenced are resolved by id wherever they are used.
      if (hasKeys(props)) {
        flushes.push([scopeId, state.scopes.get(scopeId)!, props]);
      }
    }

    if (flushes.length || pending) {
      if (channel.readyId) {
        // Globals serialize before ready data that may reference them.
        flushSerializerGlobals(boundary);
      }
      state.addResumes(
        channel,
        stringifyScopes(serializer, flushes, boundary, channel),
      );
    }
    channel.writeScopes = {};
    channel.flushScopes = false;
    if (pending) {
      state.walkOnNextFlush = true;
    }
  }
}

// Globals go out once, ahead of the first scopes or effects that may read them.
function flushSerializerGlobals(boundary: Boundary) {
  const { state } = boundary;
  const globals = takeGlobalScope(state);
  if (globals) {
    state.needsWalkerRuntime = true;
    state.resumes = concatSequence(
      state.resumes,
      stringifyScopes(state.serializer, [globals], boundary),
    );
  }
}

// Scope 0 snapshots the globals once, even when the first flush selects none.
// Assignments after that flush are unsupported.
function takeGlobalScope(state: State): ScopeFlush | undefined {
  if (state.hasWrittenGlobals) return;
  state.hasWrittenGlobals = true;
  const globals = getFilteredGlobals(state.$global);
  if (globals) return [0, globals, globals];
}

// A batch waits for each lazy module around its channel: to load, or, for one
// whose data it reads, to run the payloads written so far.
function readyBatch(
  state: State,
  channel: SerializeChannel,
  deps: Set<string> | null,
  resumes: string,
) {
  const readyId = channel.readyId!;
  const positions = (state.readyPositions ||= {});
  const own = (positions[readyId] ||= { [readyId]: 0 });
  let wait = "";
  for (let cur = channel.parent!; cur.readyId; cur = cur.parent!) {
    const id = cur.readyId;
    const position = deps?.has(id) ? positions[id][id] : 0;
    if (!(own[id] >= position)) {
      own[id] = position;
      wait += (wait ? "," : "{") + toObjectKey(id) + ":" + position;
    }
  }
  if (resumes) own[readyId]++;
  return concatSequence(wait && wait + "}", resumes);
}

function getFilteredGlobals($global: Record<string, unknown>) {
  const serializedGlobals = $global.serializedGlobals as
    | string[]
    | Record<string, boolean>
    | undefined;

  // The nonce always ships: a script or style the client renders takes it.
  let filtered: 0 | Record<string, unknown> = $global.cspNonce
    ? { cspNonce: $global.cspNonce }
    : 0;

  if (!serializedGlobals) return filtered;

  if (Array.isArray(serializedGlobals)) {
    for (const key of serializedGlobals) {
      const value = $global[key];
      if (value !== undefined) {
        (filtered ||= {})[key] = value;
      }
    }
  } else {
    for (const key in serializedGlobals) {
      if (serializedGlobals[key]) {
        const value = $global[key];
        if (value !== undefined) {
          (filtered ||= {})[key] = value;
        }
      }
    }
  }

  return filtered;
}

function appendOptToArray(arr: Chunk[] | null, opt: Opt<Chunk>) {
  arr ||= [];
  if (Array.isArray(opt)) {
    for (let i = 0; i < opt.length; i++) arr.push(opt[i]);
  } else if (opt) {
    arr.push(opt);
  }
  return arr;
}

function takePortalBodies(chunk: Chunk, state: State) {
  const result = concat(state.heldPortalBodies, chunk.portalBodies);
  state.heldPortalBodies = chunk.portalBodies = null;
  return result;
}

function hasPortalResumeOrAsync(portals: Opt<Chunk>): boolean {
  for (const portalChunk of toArray(portals)) {
    if (
      !portalChunk ||
      !portalChunk.portalTarget ||
      portalChunk.boundary.aborted
    )
      continue;
    if (portalChunk.boundary.withinCatch) return true;
    for (let cur: Chunk | null = portalChunk; cur; cur = cur.next) {
      if (
        cur.portalWalk ||
        cur.async ||
        cur.effects ||
        cur.scripts ||
        cur.deferredReady ||
        (cur.portalBodies && hasPortalResumeOrAsync(cur.portalBodies))
      ) {
        return true;
      }
    }
  }
  return false;
}

function recordFlushedPortals(
  boundary: Boundary,
  portals: Map<string, PortalOps>,
) {
  for (
    let b: Boundary | undefined = boundary;
    b && b.withinCatch;
    b = b.parent
  ) {
    b.flushedPortals = mergePortalUndo(b.flushedPortals, portals);
  }
}

function recordFlushedPortalBody(boundary: Boundary, id: string) {
  for (
    let b: Boundary | undefined = boundary;
    b && b.withinCatch;
    b = b.parent
  ) {
    (b.flushedPortalBodies ||= []).push(id);
  }
}

export function flushBoundaryPortalUndo(boundary: Boundary, state: State) {
  const attrUndo = boundary.flushedPortals
    ? serializePortalUndo(boundary.flushedPortals, state.runtimePrefix)
    : "";
  const bodyUndo = boundary.flushedPortalBodies
    ? serializePortalBodyUndo(state.runtimePrefix, boundary.flushedPortalBodies)
    : "";
  return concatScripts(attrUndo, bodyUndo);
}

function concatEffects(a: string, b: string) {
  return a ? (b ? a + " " + b : a) : b;
}

function concatSequence(a: string, b: string) {
  return a ? (b ? a + "," + b : a) : b;
}

export function concatScripts(a: string, b: string) {
  return a ? (b ? a + ";" + b : a) : b;
}

type QueueCallback = (ticked: true) => void;

const tick =
  globalThis.setImmediate ||
  globalThis.setTimeout ||
  globalThis.queueMicrotask ||
  ((cb: () => void) => Promise.resolve().then(cb));

let tickQueue: Set<QueueCallback> | undefined;

export function queueTick(cb: QueueCallback) {
  if (tickQueue) {
    tickQueue.add(cb);
  } else {
    tickQueue = new Set([cb]);
    tick(flushTickQueue);
  }
}

export function offTick(cb: QueueCallback) {
  tickQueue?.delete(cb);
}

function flushTickQueue() {
  const queue = tickQueue!;
  tickQueue = undefined;

  for (const cb of queue) {
    try {
      cb(true);
    } catch (err) {
      // One render's throwing sink must not stall the queue's other renders.
      tick(() => {
        throw err;
      });
    }
  }
}
