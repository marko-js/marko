import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  RendererProp,
  type Scope,
} from "../../common/types";
import { _try as createTry, setBranch } from "../../dom/control-flow";
import { patchers } from "../../dom/patches/apply";
import { prepareEffects, runEffects } from "../../dom/queue";
import { createAndSetupBranch } from "../../dom/renderer";
export * from "../../dom";

// In the patched document, record just the boundaries this navigation reaches.
// A later flush in the same response cannot recover a caught body.
let observing = false;
export function observeTries(visited: Set<string>) {
  if (observing) return;
  const child = patchers[PatchKey.Child];
  const caught = patchers[PatchKey.Catch];
  if (caught) {
    observing = true;
    patchers[PatchKey.Catch] = (scope, key, value) => {
      if (value) visited.add(value[1]);
      caught(scope, key, value);
    };
    patchers[PatchKey.Child] = (scope, key, value) => {
      if (
        Array.isArray(value) &&
        Array.isArray(value[1]) &&
        !scope[key]?.[AccessorProp.CatchContent]
      )
        visited.add(value[1][1]);
      child!(scope, key, value);
    };
  }
}

// The comparison page mounts the plain client template in debug mode.
const tries: {
  owner: Scope;
  accessor: string;
  id: string;
  render: ReturnType<typeof createTry>;
}[] = [];
export function _try(...args: Parameters<typeof createTry>) {
  const render = createTry(...args);
  const accessor = args[0] as string;
  const id = args[5]?.()[RendererProp.Id];
  return (owner: Scope) => {
    if (id) tries.push({ owner, accessor, id, render });
    render(owner);
  };
}

export function navigate(update: () => void, visited: Set<string>) {
  const retry: typeof tries = [];
  for (const entry of tries) {
    const { owner, accessor, id } = entry;
    if (visited.has(id) && isCaught(owner, accessor)) {
      // The outgoing catch must stop reading inputs before the body receives them.
      setBranch(owner, accessor, undefined, createAndSetupBranch);
      retry.push(entry);
    }
  }
  update();
  if (retry.length)
    runEffects(
      prepareEffects(() => {
        for (const { owner, render } of retry) {
          if (owner[AccessorProp.Gen]) render(owner);
        }
      }),
    );
}

export function caught() {
  return tries.some(({ owner, accessor }) => isCaught(owner, accessor));
}

function isCaught(owner: Scope, accessor: string) {
  const branch = owner[AccessorPrefix.BranchScopes + accessor];
  return (
    owner[AccessorProp.Gen] && branch && !branch[AccessorProp.CatchContent]
  );
}
