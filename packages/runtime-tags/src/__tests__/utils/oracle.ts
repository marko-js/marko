import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  RendererProp,
  type Scope,
} from "../../common/types";
import { _try as createTry } from "../../dom/control-flow";
import { patchers } from "../../dom/patches/apply";
import { prepareEffects, runEffects } from "../../dom/queue";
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

// The comparison page mounts the plain client template. Recreate a caught body
// with the new inputs unless the update removed its owner or replaced the catch.
const tries: {
  owner: Scope;
  link: string;
  id: string;
  render: ReturnType<typeof createTry>;
}[] = [];
export function _try(...args: Parameters<typeof createTry>) {
  const render = createTry(...args);
  const link = AccessorPrefix.BranchScopes + args[0];
  const id = args[5]?.()[RendererProp.Id];
  return (owner: Scope) => {
    if (id) tries.push({ owner, link, id, render });
    render(owner);
  };
}

export function navigate(update: () => void, visited: Set<string>) {
  const retry: (() => void)[] = [];
  for (const { owner, link, id, render } of tries) {
    const branch = owner[link] as Scope;
    if (
      visited.has(id) &&
      owner[AccessorProp.Gen] &&
      branch &&
      !branch[AccessorProp.CatchContent]
    ) {
      retry.push(() => {
        if (owner[AccessorProp.Gen] && owner[link] === branch) render(owner);
      });
    }
  }
  update();
  if (retry.length)
    runEffects(
      prepareEffects(() => {
        for (const render of retry) render();
      }),
    );
}

export function caught() {
  return tries.some(
    ({ owner, link }) =>
      owner[AccessorProp.Gen] &&
      owner[link] &&
      !owner[link][AccessorProp.CatchContent],
  );
}
