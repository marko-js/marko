import { withBranches } from "../../common/helpers";
import { SHELL_REGISTER_PREFIX } from "../../common/meta";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  RendererProp,
  type Scope,
} from "../../common/types";
import { queueEffect, runId } from "../queue";
import {
  _content as content,
  _debug_return_setup,
  type Renderer,
} from "../renderer";
import { _resumed } from "../resume";
import {
  creating,
  installPatchShells,
  patchers,
  patchScope,
  unchangedReadError,
  withCreating,
} from "./apply";
import { setupEntries } from "./setup-entry";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Setup]: Scope;
    [PatchKey.SetupValues]: Scope;
    [PatchKey.SetupIds]: string;
  }
}

// Enables branch resume handling: a page swapping shipped branches needs
// it even when no client control flow does.
const _content = /*@__PURE__*/ withBranches(content);

// A scope this flush created has no render coming: its setup envelope applies as its entry
// orders it (values after child entries, or ahead of client rows they build), renders after.
patchers[PatchKey.Setup] = patchers[PatchKey.SetupValues] = (
  scope,
  _accessor,
  value,
) => {
  if (creating && scope[AccessorProp.Gen] === runId) {
    patchScope(value, scope);
  }
};
// Setup ids the flush asks a created scope to run, in the shell's grammar: a
// client-derived local's, a subscriber's.
patchers[PatchKey.SetupIds] = (scope, _key, ids) =>
  runSetup(resolveSetupIds(ids), scope);

type SetupFn = (branch: Scope) => void;
// Each id resolves as the scope sets up, on the scope its hops reach (`accessor>…id`, a `>`
// per owner up; an id-less hop only sets the owner); a setup id runs a registration's `._`.
const resolveSetupIds = (ids: string) =>
  // `setup…!script…`: the part after `!` (index 1) holds script ids, which queue as mounts.
  ids.split("!").flatMap((part, script) =>
    part
      ? part.split(" ").map((id) => {
          const hops = id.split(">");
          const last = hops.pop()!;
          let entry: Scope | undefined;
          return (scope: Scope) => {
            const fn = _resumed[last] as
              | ({ _?: SetupFn } & SetupFn)
              | undefined;
            if (
              MARKO_DEBUG &&
              last &&
              !fn &&
              !(setupEntries && last.includes("="))
            ) {
              throw new Error(
                last.includes("=")
                  ? `The setup entry "${last}" ran before its feature installed it.`
                  : `No registration for the setup id "${last}".`,
              );
            }
            let owner = scope;
            for (const hop of hops) {
              owner = hop
                ? (((scope = scope[hop] as Scope)[AccessorProp.Owner] = owner),
                  scope)
                : owner[AccessorProp.Owner]!;
            }
            if (fn) {
              if (script) queueEffect(scope, fn);
              else (fn._ || fn)(scope);
            } else if (setupEntries && last) {
              // An id no registration names is a setup entry (`key=id…`, keyed as a patch's),
              // parsed on its first run and applied as a setup envelope's.
              patchScope((entry ||= toSetupEntry(last.split("="))), scope);
            }
          };
        })
      : [],
  );
const toSetupEntry = ([key, ...ids]: string[]) => ({ [key]: ids }) as Scope;
// Setup renders now (the scope's first render); scripts set their scope's owner now, as a
// scope created in it may render through it, and queue as mounts.
const runSetup = (fns: SetupFn[], scope: Scope) => {
  for (const fn of fns) fn(scope);
};
// A shell's parts, kept on the registered factory for the loop patcher,
// which reconciles from them rather than a renderer.
export type Shell = [template: string, walks: string, setup: SetupFn | 0];
type ShellArgs = [...Shell, params?: 0, scopesAccessor?: Accessor];
// Set by `patches/hoist`, linked where a hoist reads through content a patch builds from
// a shell: it reads the set the content's scopes join. Unset, this folds away.
let readShellScopes:
  | ((parts: Shell, registered: Renderer & ContentFactory) => ShellArgs)
  | undefined;
export const installShellScopes = (read: NonNullable<typeof readShellScopes>) =>
  (readShellScopes = read);
export type ContentFactory = ((owner?: Scope) => Renderer) & {
  [RendererProp.Shell]?: Shell;
};

// A shell registers under `=` and its id, apart from the module's registration, so a flush
// creates from it before the module loads. A miss calls `undefined`, which rejects the patch.
export const getContent = (id: string | undefined, owner?: Scope) => {
  const registered = (_resumed[SHELL_REGISTER_PREFIX + id] || _resumed[id!]) as
    | ContentFactory
    | Renderer
    | undefined;
  if (MARKO_DEBUG && !registered) {
    throw id
      ? new Error(`A patch names content "${id}" the page cannot resolve.`)
      : unchangedReadError(
          "shows a branch the page has no shell for",
          "the `<if>`'s condition",
        );
  }
  return typeof registered === "object" ? registered : registered!(owner);
};
// A content id's renderer: `^id`/`^^id` bind the tag's scope/owner, `hop… id`
// steps down, `^F N id` up to a row. A bare `id` binds `bareOwner`.
export const getContentAt = (scope: Scope, id: string, bareOwner?: Scope) => {
  let owner: Scope | undefined;
  while (id[0] === "^") {
    owner = owner ? owner[AccessorProp.Owner]! : scope;
    id = id.slice(1);
  }
  const hops = id.split(" ");
  id = hops.pop()!;
  if (hops.length) {
    if (!owner) {
      for (owner = scope; owner[AccessorProp.Owner];) {
        owner = owner[AccessorProp.Owner]!;
      }
    }
    for (const hop of hops) owner = owner[hop] as Scope;
  }
  return getContent(id, owner || bareOwner);
};
// The live branch at `accessor` renders `content`: linked to its owner as one created for it is,
// for entries walking up through it (the document links it only where client code reads it).
export const linkContentOwner = (
  scope: Scope,
  accessor: Accessor,
  content: Renderer,
) =>
  ((scope[AccessorPrefix.BranchScopes + accessor] as Scope)[
    AccessorProp.Owner
  ] = content[RendererProp.Owner] || scope);

// Takes the mark of a debug shell whose content returns and sets up nothing.
const emptySetup = (_?: Scope) => {};
// `"id setup…!scripts…;walks;template"` (`,` for `;walks;` when walk-less):
// setup renders inside the created scope's setup, `!` opens the mount scripts.
installPatchShells((shell: string) => {
  // A debug shell of content with a `<return>` leads with `^` (its mark).
  const returns = MARKO_DEBUG && shell[0] === "^";
  // A bare `id setupIds` is content the page's bundle registers.
  const [, id, setupIds, walks = "", template] =
    /(.*?)(?: (.*?))?(?:;(.*?);|,|$)(.*)/s.exec(
      returns ? shell.slice(1) : shell,
    )!;
  const resolved = setupIds && resolveSetupIds(setupIds);
  const setup =
    resolved && ((branch: Scope) => withCreating(runSetup, resolved, branch));
  const parts: Shell = [
    template,
    walks,
    returns ? _debug_return_setup(setup || emptySetup) : setup || 0,
  ];
  const registered = _resumed[id] as Renderer & ContentFactory;
  if (MARKO_DEBUG && !/[;,]/.test(shell) && !registered) {
    throw new Error(`No registration for the shell "${id}".`);
  }
  // A shell with no markup creates what the bundle registers: a template's
  // renderer, or content's factory.
  const clone = !template &&
    registered && {
      [RendererProp.Clone]:
        registered[RendererProp.Clone] || registered()[RendererProp.Clone],
    };
  const factory = _content(
    id,
    ...(readShellScopes ? readShellScopes(parts, registered) : parts),
  );
  const fromShell: ContentFactory = (_resumed[SHELL_REGISTER_PREFIX + id] = (
    owner?: Scope,
  ) => Object.assign(factory(owner), clone));
  fromShell[RendererProp.Shell] = parts;
  // `registered` is read before `_content` registers its factory under the id:
  // the page's own registration stays, else the shell, till a later module's.
  _resumed[id] = registered || fromShell;
});
