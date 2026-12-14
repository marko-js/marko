import { AccessorProp, type Scope } from "../../common/types";
import { _load_signal as _base_load_signal, type _load_trigger } from "../load";
import { ready as _base_ready, readyIds } from "../resume";
import type { Signal } from "../signals";
import { creating } from "./apply";

// By ready id, what a flush creating a lazy template waits for: its module
// and input signal loads, their promise once started, then `1` once landed.
const loads: Record<string, (() => Promise<unknown>)[] | Promise<unknown> | 1> =
  {};

// Ready by the page's own loads: a module the document loaded on a trigger
// still lands its signals before a flush creates from it.
function isReady(readyId: string) {
  return readyIds[readyId] === 1;
}

export const isLoaded = (id: string) =>
  loads[id] ? loads[id] === 1 : isReady(id);

// A load a patch starts and fails is not the page's end: its loaders stay
// for the next patch to retry, and `onFail` rejects the flushes waiting on it.
// Landed, it makes the page ready, or applies them where its load entry already did.
export function startLoad(
  id: string,
  onLoad: () => void,
  onFail: (id: string) => void,
) {
  const pending = loads[id];
  if (Array.isArray(pending)) {
    loads[id] = Promise.all(pending.map((load) => load())).then(
      (_: unknown[]) => {
        loads[id] = 1;
        isReady(id) ? onLoad() : _base_ready(id);
      },
      (_: unknown) => {
        loads[id] = pending;
        onFail(id);
      },
    );
  }
}

/** A load a flush creating the lazy template `id` waits for. The page entry
 * registers the module's: a module registering its own would bundle it. */
export function _load_lazy(id: string, load: () => Promise<unknown>) {
  if (Array.isArray(loads[id])) loads[id].push(load);
  else if (!loads[id]) loads[id] = [load];
}

/** A lazy child's input signal on a patch page: a flush loads it untriggered; it applies
 * at once except to a child the client is still inserting, which buffers it until the insert. */
export function _load_signal(
  load: () => Promise<{ _: Signal }>,
  id: string,
  trigger?: ReturnType<typeof _load_trigger>,
) {
  const buffered = _base_load_signal(trigger ? trigger(load) : load);
  const apply: Signal & { _?: Signal } = (scope: Scope, value: unknown) => {
    if (creating) scope[AccessorProp.Load] ??= 0;
    ((!scope[AccessorProp.Load] && apply._) || buffered)(scope, value);
  };
  _load_lazy(id, (_?: never) => load().then((mod) => (apply._ = mod._)));
  return apply;
}

/** A patch page's load entry: the page is ready once per id, and a flush's load may
 * have made it so first. */
export function ready(readyId: string) {
  isReady(readyId) || _base_ready(readyId);
}
