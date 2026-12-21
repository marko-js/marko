import { DOCUMENT_SETUP_ID } from "../../common/meta";

// Shells (`id marker;walks;template`): raw for the server's static
// renders, quoted on first ship as flush list members to create from.
export const rawShells: Record<string, string> = {};
// How many ids `rawShells` holds, so a request never counts its keys.
export let shellCount = 0;
// The shells each shell's setup entries build from, shipped with it: the
// client may run that setup before any flush renders what they build.
export const setupShells: Record<string, string[]> = {};
const quotedShells: Record<string, string> = {};
const quotedRefs: Record<string, string> = {};

// A module re-evaluated (a dev edit) re-registers under the same ids.
export function _shells(registered: Record<string, string | JoinedShell>) {
  for (const id in registered) {
    const value = registered[id];
    const built: string[] = [];
    const shell =
      typeof value === "string" ? value : joinShell(id, value, built);
    if (rawShells[id] !== shell) {
      if (rawShells[id] === undefined) shellCount++;
      rawShells[id] = shell;
      quotedShells[id] = quotedRefs[id] = "";
      setupShells[id] = built;
    }
  }
}

// A shell whose setup marker joins at load, its id the registered key:
// `mark id setup…!scripts…rest`, where `mark` is a debug build's `^`.
type JoinedShell = [setup: ShellSetup, rest?: string, mark?: string];
// A shell's setup ids and scripts, led by those of each scope its markup composes,
// each addressed by that scope's hop (`accessor>id`); an entry builds from `shell`.
type ShellSetup = [
  setup: (string | [key: string, shell: string, ...ids: string[]])[],
  scripts?: string[],
  ...composed: [hop: string, setup: ShellSetup][],
];

function joinShell(
  id: string,
  [setup, rest = "", mark = ""]: JoinedShell,
  built: string[],
) {
  const ids: string[] = [];
  const scripts: string[] = [];
  if (addSetup(setup, "", ids, scripts, built)) {
    built.length = 0;
    return mark + id + " " + DOCUMENT_SETUP_ID + ",";
  }
  return (
    mark +
    id +
    (ids.length || scripts.length
      ? " " + ids.join(" ") + (scripts.length ? "!" + scripts.join(" ") : "")
      : "") +
    rest
  );
}

function addSetup(
  setup: ShellSetup,
  hop: string,
  ids: string[],
  scripts: string[],
  built: string[],
): boolean {
  if (setup[0][0] === DOCUMENT_SETUP_ID) return true;
  for (let i = 2; i < setup.length; i++) {
    const [composedHop, composed] = setup[i] as [string, ShellSetup];
    if (addSetup(composed, hop + composedHop, ids, scripts, built)) return true;
  }
  const [own, ownScripts] = setup;
  for (const id of own) {
    if (typeof id === "string") {
      ids.push(hop + id);
    } else {
      built.push(id[1]);
      ids.push(hop + id.join("="));
    }
  }
  if (ownScripts) for (const id of ownScripts) scripts.push(hop + id);
  return false;
}

// Flushes ride one per line, so the markup's newlines escape too.
// A reference names the shell's id and setup ids, not its markup.
export function quotedShell(id: string, ref?: boolean) {
  return ref
    ? (quotedRefs[id] ||= quoteShell(
        rawShells[id].slice(0, rawShells[id].search(/[;,]/)),
      ))
    : (quotedShells[id] ||= quoteShell(rawShells[id]));
}

const unsafeShellReg = /[`\\\n\r]|\$\{/g;
const replaceUnsafeShell = (c: string) =>
  c === "\n" ? "\\n" : c === "\r" ? "\\r" : "\\" + c;
const quoteShell = (str: string) =>
  "`" +
  (unsafeShellReg.test(str)
    ? str.replace(unsafeShellReg, replaceUnsafeShell)
    : str) +
  "`";
