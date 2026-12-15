import type { PendingRender } from "../dom/queue";
import type { Renderer } from "../dom/renderer";
import type { SignalFn } from "../dom/signals";
import type { AccessorProp, RendererProp } from "./accessor.debug";
import * as BoundFnProp from "./constants/bound-fn-prop";
import * as ControlledType from "./constants/controlled-type";
import * as IdHop from "./constants/id-hop";
import * as NodeType from "./constants/node-type";
import * as PatchPairing from "./constants/patch-pairing";
import * as PatchRequestKind from "./constants/patch-request-kind";
import * as PatchResponseProp from "./constants/patch-response-prop";
import * as ReservedId from "./constants/reserved-id";
import * as ResumeSymbol from "./constants/resume-symbol";
import * as SignalKey from "./constants/signal-key";
import * as UpdatesFrom from "./constants/updates-from";
import * as WalkCode from "./constants/walk-code";
import * as WalkRangeSize from "./constants/walk-range-size";
export type Falsy = undefined | null | false | 0 | "";
export interface BranchScope extends Scope {
  [AccessorProp.StartNode]: ChildNode;
  [AccessorProp.EndNode]: ChildNode;
  [AccessorProp.ParentBranch]: BranchScope | undefined;
  [AccessorProp.AbortScopes]: Set<Scope> | undefined;
  [AccessorProp.BranchScopes]: Set<BranchScope> | undefined;
  [AccessorProp.Renderer]: Renderer | string;
  [AccessorProp.AwaitCounter]: AwaitCounter | undefined;
  [AccessorProp.PendingEffectScopes]: Scope[] | null | undefined;
  [AccessorProp.PlaceholderBranch]: BranchScope | undefined | 0;
  [AccessorProp.TryBranch]: BranchScope | undefined;
  [AccessorProp.PendingRenders]: PendingRender[] | 0 | undefined;
  [AccessorProp.BranchRenders]: PendingRender | undefined;
  [AccessorProp.DetachedAwait]:
    | Partial<Pick<Renderer, typeof RendererProp.Setup>>
    | 0
    | undefined;
  [AccessorProp.PendingScopes]: Scope[] | void;
}
export interface Scope {
  [AccessorProp.Owner]: Scope | undefined;
  [AccessorProp.Global]: Record<string, unknown>;
  [AccessorProp.Id]: number;
  // Generation: 0 destroyed, 1 resumed from SSR, `runId` created this run,
  // else live from an earlier run. See CONTEXT.md › Generation.
  [AccessorProp.Gen]: number;
  [AccessorProp.AbortControllers]:
    | Record<string | number, { abort(): void; signal?: AbortSignal } | void>
    | undefined;
  [AccessorProp.ClosestBranch]: BranchScope | undefined;
  [AccessorProp.ClosestBranchId]: number | undefined;
  [AccessorProp.PendingEffects]: Set<SignalFn> | null | undefined;
  [AccessorProp.Subscriptions]: Set<Scope>[] | undefined;
  [x: `___${string}`]: never;
  [x: string | number]: any;
  [x: symbol]: unknown;
}

type ResumeSymbol = ResumeSymbol.Value;
export { ResumeSymbol };

export interface AwaitCounter {
  m?: 0 | { (): void; (effects: unknown[]): unknown[] };
  i: number;
  c: () => void | 1;
  // Patch callbacks waiting for the try's streamed body, in arrival order.
  l?: (() => void)[];
}

export {
  AccessorPrefix,
  AccessorProp,
  ActProp,
  ClosureScopesProp,
  PatchKey,
  ClosureSignalProp,
  ClosureSubscriberProp,
  HoldProp,
  PatchPendingProp,
  PendingRenderProp,
  RenderDataProp,
  RendererProp,
} from "./accessor.debug";

type BoundFnProp = BoundFnProp.Value;
export { BoundFnProp };

type NodeType = NodeType.Value;
export { NodeType };

type PatchResponseProp = PatchResponseProp.Value;
export { PatchResponseProp };

// Reserved character codes: 0-31 [control chars], 34 " [double quote],
// 39 ' [single quote], 92 \ [backslash], 96 ` [backtick]
type WalkCode = WalkCode.Value;
export { WalkCode };

type WalkRangeSize = WalkRangeSize.Value;
export { WalkRangeSize };

type ReservedId = ReservedId.Value;
export { ReservedId };

type SignalKey = SignalKey.Value;
export { SignalKey };

export type Accessor = string;

export type EncodedAccessor = number | string;

export interface $Global {
  [x: PropertyKey]: unknown;
  signal?: AbortSignal;
  cspNonce?: string;
  renderId?: string;
  runtimeId?: string;
  /** @internal */
  __flush__?($global: $Global, html: string): string;
}
export interface Input {
  [x: PropertyKey]: unknown;
}
export interface TemplateInput extends Input {
  $global?: $Global;
}

export interface Template {
  mount(
    input: Input,
    reference: Node,
    position?: InsertPosition,
  ): MountedTemplate;
  render(input?: Input): RenderedTemplate;
  /** Renders a patch for a request `patchRequestKind` reads as `PatchRequestKind.Patch`, under `patchResponseHeaders`.
   * Pass the request method so a POST can restore caught content without a second request.
   * @experimental The patch protocol may change in a minor release. */
  patch(input?: Input, headers?: Headers, method?: string): RenderedTemplate;
}

export interface MountedTemplate {
  value: unknown;
  update(input: unknown): void;
  destroy(): void;
}

export type RenderedTemplate = PromiseLike<string> &
  AsyncIterable<string> & {
    toReadable(): ReadableStream<Uint8Array<ArrayBufferLike>>;
    pipe(stream: {
      write(chunk: string): unknown;
      end(): unknown;
      flush?(): void;
      destroy?(): void;
      emit?(name: PropertyKey, ...args: unknown[]): unknown;
    }): void;
    toString(): string;
    catch<T = never>(
      onrejected?: ((reason: unknown) => T | PromiseLike<T>) | undefined | null,
    ): Promise<string | T>;
    finally(onfinally?: (() => void) | undefined | null): Promise<string>;
  };

type ControlledType = ControlledType.Value;
export { ControlledType };

type UpdatesFrom = UpdatesFrom.Value;
export { UpdatesFrom };

type IdHop = IdHop.Value;
export { IdHop };

type PatchPairing = PatchPairing.Value;
export { PatchPairing };

type PatchRequestKind = PatchRequestKind.Value;
export { PatchRequestKind };
