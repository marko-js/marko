// Patch wire entry kinds — a namespace of their own: `patchers` dispatch is
// patch-only, so these never meet live scope accessor prefixes.

// A native attribute: `accessor$name` in optimized output, or just `name`
// for the first node the walk stores in the scope (accessor `a`).
export const Attr = "a";
// A class name or style property the client writes over the template's static parts:
// `accessor$name`, even on the first node.
export const AttrClassItem = "K";
export const AttrStyleItem = "Y";
// A spread's whole attribute set: the client re-applies it as a render.
export const Attrs = "j";
// A native tag's content: its id (`getContentAt`), or `0` for none.
export const AttrContent = "C";
// A function a patch binds to a slot or a fill, by its registration and owner hops.
export const Bind = "d";
export const BindFill = "u";
export const Branch = "b";
export const Catch = "k";
export const Child = "c";
export const Control = "n";
export const Effect = "e";
// An unescaped hole: the client re-parses the markup into its range.
export const Html = "q";
// A dynamic tag whose renderer arrives as input: the entry renders it.
export const DynamicTag = "f";
// Mirrors `AccessorProp.Global` on live scopes.
export const Global = "$";
// A signal of a scope the patch writes, by id, run once its members are in.
export const Render = "i";
// A closure an owner's change re-runs in its subscribed scopes, by id.
export const Subscribers = "S";
// Setup-only: what a created scope sets up, in the shell's `setup…!scripts…` grammar. An id
// here runs its setup, where `Render` runs its signal.
export const SetupIds = "I";
export const Loop = "l";
export const Pending = "p";
// Shell-only setup entries (`key=id…`), for content a created scope always builds:
// an `<await>`'s body, from its shell; a `<try>`'s, with its `@catch` and `@placeholder`;
// and what its setup always does.
export const AwaitBody = "P";
export const TryBody = "T";
// The page's nonce, for the created scope's `<script>`s and `<style>`s (`key=accessor…`).
export const Nonce = "N";
// The shell rule and nonce of the created scope's `<style>` tags (`key=accessor…`).
export const StyleShell = "Q";
export const QueuedEffect = "h";
export const Setup = "s";
// A created scope's setup values, which its child entries precede: a value's
// renders may read what they write.
export const SetupValues = "o";
// A `<show>` over request data, by its accessor: the display bit, or
// `[display, start]` where its body has a start marker.
export const Show = "g";
// A `<style>` interpolation: `accessor name`, the client rewrites the rule.
export const Style = "y";
export const Text = "t";
// A text-only element (or comment) body: the client rewrites its content.
export const TextContent = "m";
// A registered fill, by its registration: a dynamic tag's variable, or a `<let>`'s, where a
// controlled one's sets it and an uncontrolled one's (setup only) initializes it.
export const Fill = "F";
export const LoopItem = "r";
// Setup-only: a child's tag-variable wiring, by its accessor in its call site's scope.
export const Var = "z";
// A plain write of a value into the scope's slot (`patches/write`): a handler,
// a created scope's seed, or a value a bound registration resolves by path.
export const Write = "w";
export const MarkedWrite = "x";

type Self = typeof import("./patch-key");
export type Value = Self[keyof Self];
