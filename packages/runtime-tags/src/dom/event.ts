import { assertHandlerIsFunction } from "../common/errors";
import { rendering } from "./queue";

type EventNames = keyof GlobalEventHandlersEventMap;

export function _on<
  T extends EventNames,
  H extends
    | false
    | null
    | undefined
    | ((ev: GlobalEventHandlersEventMap[T], target: Element) => void),
>(element: Element, type: T, handler: H) {
  if (MARKO_DEBUG) {
    assertHandlerIsFunction(
      "on" + type[0].toUpperCase() + type.slice(1),
      handler,
    );
  }

  (element as any)[delegate(type, handleDelegated)] = handler || null;
}

// Deliberately a single document-level listener (bundle size): ShadowRoot events
// retarget to the host and never reach handlers; shadow trees aren't a supported target.
export const delegate = (type: string, handler: EventListener) =>
  // The digit prefix keeps event types named after `Function` properties
  // (`name`, `length`, …) from reading truthy and skipping registration.
  ((handler as any)[1 + type] ||=
    (document.addEventListener(type, handler, true), 1 + type));

// Installed by acts: the run the page's handlers of an event feed, and in a patch
// build, an act around a link click's or submit's (`openDispatchAct`).
let openDispatch: ((ev: Event) => undefined | (() => void)) | undefined;
export const installDispatchActs = (open: NonNullable<typeof openDispatch>) =>
  (openDispatch = open);

function handleDelegated(ev: GlobalEventHandlersEventMap[EventNames]) {
  let target = !rendering && (ev.target as ParentNode | null);
  if (MARKO_DEBUG) {
    Object.defineProperty(ev, "currentTarget", {
      configurable: true,
      get() {
        console.error(
          "Event.currentTarget is not supported in Marko's delegated events. Instead use an element reference or the second parameter of the event handler.",
        );
        return null;
      },
    });
  }

  let close: undefined | (() => void);
  while (target) {
    if (openDispatch && (target as any)[1 + ev.type])
      dispatchWithActions(target, ev, (close ||= openDispatch(ev)));
    else (target as any)[1 + ev.type]?.(ev, target);
    target = ev.bubbles && !ev.cancelBubble && target.parentNode;
  }
  close?.();

  if (MARKO_DEBUG) {
    delete (ev as any).currentTarget;
  }
}

// A throwing handler must end its dispatch before another action can start.
function dispatchWithActions(
  target: ParentNode,
  ev: Event,
  close?: () => void,
) {
  try {
    (target as any)[1 + ev.type](ev, target);
  } catch (error) {
    close?.();
    throw error;
  }
}
