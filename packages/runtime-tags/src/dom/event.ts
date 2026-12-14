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

export type EventSlot = [
  target: Element | undefined,
  type: string,
  handler: ((ev: Event, target: Element) => void) | false | null | undefined,
];

let additionalHandlers: 1 | undefined;

export function setEventTarget(slot: EventSlot, element?: Element) {
  const [prev, type] = slot;
  if (prev !== element) {
    const key = 2 + type;
    if (prev) (prev as any)[key].delete(slot);
    if ((slot[0] = element)) {
      additionalHandlers = 1;
      delegate(type, handleDelegated);
      ((element as any)[key] ||= new Set()).add(slot);
    }
  }
}

// Deliberately a single document-level listener (bundle size): ShadowRoot events
// retarget to the host and never reach handlers; shadow trees aren't a supported target.
export const delegate = (type: string, handler: EventListener) =>
  // The digit prefix keeps event types named after `Function` properties
  // (`name`, `length`, …) from reading truthy and skipping registration.
  ((handler as any)[1 + type] ||=
    (document.addEventListener(type, handler, true), 1 + type));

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

  while (target) {
    (target as any)[1 + ev.type]?.(ev, target);
    if (additionalHandlers) {
      const slots = (target as any)[2 + ev.type] as Set<EventSlot> | undefined;
      if (slots) {
        for (const slot of slots) {
          if (slot[2]) slot[2](ev, target as Element);
        }
      }
    }
    target = ev.bubbles && !ev.cancelBubble && target.parentNode;
  }

  if (MARKO_DEBUG) {
    delete (ev as any).currentTarget;
  }
}
