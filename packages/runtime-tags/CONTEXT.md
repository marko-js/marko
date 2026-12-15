# Runtime Tags (Marko 6)

Marko 6 compiles `.marko` templates into one dependency graph, then lowers it
to streaming HTML and resume state or fine-grained DOM code.

This is the canonical implementation glossary. _Avoid_ lists name misleading
synonyms, not exact APIs, platform types, or legacy options. Record a rename
in the entry's _Avoid_ when it is agreed. See
[RESUMABILITY.md](./RESUMABILITY.md) for the architecture and code map.

## Compiler model

**Section**:
A compile-time analysis and codegen unit formed from a template program or
non-inlined tag body. Sections own bindings and signals; scopes are their live
executions.
_Avoid_: fragment, block, component

**Known child**:
A section its callers render in place and pass params to (`isKnownChild`): a
template's root, or a `<define>` body its direct calls render. Text beside its
edges is its callers'. Patches handle both alike: the params' groups gate
writes in the body and the sections inside it, a flush writes its scope, and a
created one seeds from its setup envelope.
_Avoid_: inlined section, called body, define root, root-like body

**Binding**:
The compiler record for a template value or property, including its reads,
assignments, aliases, closures, hoists, consumers, and sources. Only retained
runtime values occupy accessor-addressed scope slots. Distinct from Babel's
lexical `Binding`.
_Avoid_: dependency, runtime container

**Node binding**:
The dom binding for the node client code reaches a tag at (`extra.nodeBinding`):
its element, a control-flow tag's marker, or an only child's parent element.
Its accessor is the runtime's `nodeAccessor`; the tag's other scope slots
(branch scopes, conditional renderer) are keyed by a prefix plus it.
_Avoid_: node ref

**Referenced bindings**:
The canonical zero/one/many collection of bindings that schedule an expression
or function. Constants, DOM getters, and safe lazy reads are tracked separately.
_Avoid_: refs, dependencies

**Sources**:
The transitive roots that can make a binding browser-relevant, split into
non-parameter `state` and template- or body-parameter `param` roots. `state`
does not mean only `<let>` values. The record also carries `global` (the
`$global` binding's, and in a patch build what reads it: only a patch changes
`$global` after the page renders) and `always` (read whatever changes).
_Avoid_: dependencies, referenced bindings, provenance

**Derives from**:
What a binding's value is computed from: the expressions it reads
(`derivedFrom`, whose reverse is an expression's `derives`) and, for an
alias, the binding it aliases (`aliasOf`), summarized by kind as its
_sources_.
_Avoid_: upstream, downstream, feed, feeder

**Readers**:
What reads a value through its aliases and derives links: its _reason_, and
bits for the reads it lands in (a retained read, and one using it as more than
a dynamic tag's name; in a patch build also one rendering it as content, or a
`<let>`'s initial value). An alias (`<const/b=a/>`) is no read, so `a`'s readers
include `b`'s; a computing init (`<const/b=a + 1/>`) is a read of `a`, and the
walk goes on into `b`'s readers.
A call site maps the callee's param reasons through the expressions it passes,
to their sources (a passed `<let>` gives a state reason). The reads themselves
are walked when asked (`someReachedRead`), as for content sites.
A function that is its own expression is followed as each binding holds it: a
read that only calls it (`get()`) hands on the call's result and ends the walk,
and a value another read computes from it (an object holding it) may give it
back, so that value's readers pass calls. The readers of a function inside a
larger expression pass calls too: what the expression (an object, a tag's
attributes read as one) writes beside it may hand it back with no read.
_Avoid_: landing read

**Branch expression**:
The expression a branch section is rendered by: an `<if>` condition, a
`<for>` collection, or a dynamic tag's renderer (`branchExpr`).
_Avoid_: upstream, selection (a keyed `<for>` row selector aside)

**Optional branch**:
A branch section its branch expression's value can leave unrendered: an `<if>` body, or
a `<for>` body (rendered once per item). An `<await>` or `<try>` body renders
for every value its branch expression takes; an error renders the catch content instead.
_Avoid_: reselected, conditional branch

**Catch content**:
A `<try>`'s `@catch`, rendered with the error in place of the body once the
body throws or rejects. Rendering inside the `<try>` is then ignored until the
`<try>` itself is replaced. When more than one part of the body throws, which
error it receives is unspecified and may differ between the server render (the
first in document order) and a client render (the first its run reaches), so no
code holds an order.

**Closure**:
A binding read by another section, allowing its signal to notify live child
scopes. This names a binding relationship, not a JavaScript function closure.
_Avoid_: captured variable, hoist

**Local closure**:
An attribute tag `<for>` param read from content the loop creates. The loop
passes it when it creates that content, which holds it as a param that the
content's call site supplies and nested sections read as a closure.
_Avoid_: loop local holder

**Tag variable**:
The value a tag returns, named after `/` (`<let/count=0>`, `<child/api>`). It
is a render-time value of the scope that declares it, so module scope
(`static`, `export`) never sees it.
_Avoid_: ref

**Initial value**:
A `<let>`'s value as its scope is created, from its `value=` (`initialValue`).
An uncontrolled `<let>` still receives each later `value=`, but ignores it
unless a change handler has since been set. In a patch template, the server
renders it where its `value=` reads only `<let>`s created with its scope, at
theirs, and no patch fills it or state that reads; otherwise client code
computes it.
_Avoid_: first value, init (for a `<let>`'s value)

**Draft**:
A `<draft>`'s tag variable: it shows its source, its `value=`, as a `<const>`
does, until it is assigned (`_draft`). An act holds what it assigns until the
act ends; an assignment outside any act keeps, as a `<let>`'s does. The client
keeps its hold at the id where a controlled `<let>` keeps its change handler;
the server keeps none. A patch fills its source in live scopes, as it does a
controlled `<let>`'s value. A draft nothing assigns is a `<const>`.
_Avoid_: optimistic value, overlay

**Act**:
One call of an `<action>` (`dom/action.ts`), a form reset's handlers, or under
patches a link click's or submit's handlers, whose changes go to the last action
they started instead, if any. It stays open while any of these is: its
synchronous run; the promise it returns, whose changes after an `await` (made by
no event handler) are the act's; a cancelable dispatch it runs in until the next
frame, or until the end of the patch a router starts in that dispatch, which
claims it; and its update's render, the run that renders what it changed and
every `<await>` that run makes pending, until each settles and renders, nested
ones included. It ends answered once its promise or such an `<await>` fulfills,
or its patch's page arrives; else with no answer. An action's variable is
`[fn, pending]`: `pending` is whether one of its acts is open. A flush in a
dispatch with an act waits for the frame. An act shows its pending state once
it holds a draft, or from its start where the template reads its action's
`pending`; an `<await>` its own update makes pending then keeps the body it
shows, with no `@placeholder`, until the value settles.
_Avoid_: transaction, transition, mutation

**Hold**:
What keeps a draft off its source: one record per draft, with its latest
source, the act holding it (the last to change it), what the draft showed before
the acts that held it and whether one got an answer. A change outside any act
starts a hold with none (unlinking the act holding the last); an act's change
takes over a hold an act keeps. Once its act ends, the draft shows its
source if one got an answer, else what it showed before them.
_Avoid_: guess, overlay

**Value kind**:
What a value may be, as far as the template shows: a non-empty string, a falsy
primitive, nullish, another primitive, a function or object written in the
template, a template, or unknown; with which templates. An expression's is
read from the expression, the `<const>` values it names and its imports.
_Avoid_: type, inferred type, shape

**Module read**:
A read of an import binding (`styles.box`, `logo`) and its member names, which
the module can evaluate once its imports load: so a template may write it into
markup built when the module loads. `server`/`client` imports, which exist in
one output only, and destructured tag variables are not module reads.
_Avoid_: static value, constant import

**Style import**:
A module read of a stylesheet module: an import whose source names one (`.css`,
`.scss`, `.css.ts`, …, matched by path as `@marko/vite` keeps them), or a
`<style/name>` tag variable (a namespace import of the tag's own module). Its
reads are class name strings, so a class built from them renders like a literal.
_Avoid_: CSS module (vanilla-extract and plain stylesheets match too)

**Hoist**:
A tag-variable read before its declaring tag within the enclosing body, or from
outside that body. It lowers through a getter and may cross sections; it is not
JavaScript declaration hoisting.
_Avoid_: closure

**Intersection**:
A canonical set of bindings whose shared work waits for every member in the
current render generation. Remaining intersections lower through `_or`.
_Avoid_: dependency array, join

**Signal**:
The translator's bucket of client work for a section, keyed by setup, one
binding, or an intersection. Its lowered runtime function receives a scope and
optional value; helpers such as `_const`, `_let`, and `_or` add storage, dirty
checking, or coordination.
_Avoid_: observable, reactive value

**Effect**:
Client work queued after pending renders, including `<script>`, `<lifecycle>`,
handler attachment, and controllable setup. Resumable effects register and
queue per scope through `_script`. An effect runs once the renders of its run
are done, so the DOM it reads is final, its child scopes' included. Nothing
about their order is guaranteed (between a scope and the scope rendering it,
side by side, within one scope, on mount or on update), so no code holds one.
_Avoid_: lifecycle hook, arbitrary JavaScript side effect

**Reason**:
The `Sources` whose changes lead client code that runs after resume to read a
section's scope, a scope property, a marker, or a registered value: `always`
for reads on resume (effects, handlers), state for reads a client change
starts, params for reads only a caller's change starts. Unset means nothing
reads it. Analysis records reasons; translate concludes from them.
_Avoid_: serialization flag, demand

**Write reason**:
Translate's conclusion from a slot's reason (`getWriteGuard`): whether
and under which guard the server writes it.
`always` and state reasons write unconditionally; param-only ones are
_guarded_ (`isGuardedReason`): each call site guards them.
At a call site the guard is one runtime value for plain and patch templates:
two bits per param reason group, client renders and server contributes; a
patch template reads the pair as where the group updates from.
_Avoid_: serialization flag, serialized value, conditional reason, ownership mask as a second value

**Param reason group**:
A param set a template's call sites report as two bits (`paramReasonGroups`),
built from what each write reason leaves guarded. The list is the
template's interface to its callers, fixed at analyze exit.
A patch template adds a group for each question its output asks of where
existing sources update from: fills, writes, intersections, var wiring
(`ensurePatchReasonGroups`), and call sites' param group sources
(`addKnownTagReasons`).

**Ungated group**:
The sources no caller gates (`hasUngatedSource`), checked as one more group
(`UNGATED`): `$global` beside a reason's param groups, and also a param no
known caller passes beside a write's caller groups. Only a patch changes them,
so every render passes the group the server's constant and no mask holds it: a
check folds as for that value (`getPatchCheckBit`), or reads the render
context, a page render for `_write_if` (`$scope_page`) and unpatched structure
for `_unfilled_if` (`_unfilled_if()`).
_Avoid_: global dimension, server-only flag

**Slot**:
What analysis records, with its reason, for one thing client code may read
after resume: either a place in a scope the server writes at an _accessor_ (a
value, a change handler, an owner link), or a fact a guard decides on (a
control-flow tag's condition changing, a branch or the scope itself resuming, a
known tag's param group). Owned by a binding or a section, found by owner and
kind.
_Avoid_: serialize key, prop key

## DOM runtime

**Scope**:
A section's runtime record: a plain object of value slots and reserved runtime
state keyed by accessors. Not a lexical scope, component instance, or `$global`.
_Avoid_: component state, context

**Accessor**:
A scope property's key; the property itself is a _scope slot_. Debug builds use
readable strings and optimized builds use compact encodings from the lockstep
`src/common/constants/*[.debug].ts` pairs.
_Avoid_: slot (the analysis record; see Slot), value

**Generation**:
`Scope[AccessorProp.Gen]`, the run a scope belongs to, compared against the
`runId` counter in `dom/queue.ts` (which starts at 2). Four states: `0`
destroyed, `1` resumed from SSR, `=== runId` created during this run, and
`> 0 && < runId` live from an earlier run. The distinction decides whether a
write lands in place or queues a render — a `<let>` write into a same-run scope
is applied directly, while an earlier-run scope schedules one — and destroyed
scopes are skipped entirely.
_Avoid_: version, revision

**Owner**:
The scope reached through the owner accessor for values captured from enclosing
or invoking content. Ownership is separate from DOM nesting and `parentBranch`.
_Avoid_: parent scope, DOM parent

**Content**:
Renderable children passed to a tag. The Tags API calls this _content_; syntax
and ASTs say _body_, while the Class API says `renderBody`.
_Avoid_: children, renderBody, body outside syntax or AST discussion

**Content site**:
A dynamic tag rendering content in a template the content is passed to: one
naming it, or naming what holds it as `content`. A deep site is one past a
further call, whose template's root edge follows that call, unseen from the first.
_Avoid_: render target, consumer

**Client renderer (`Renderer`)**:
A descriptor for creating a branch, carrying clone/setup/parameter work and
optional owner or closure data. Its static shape starts as a template and walk
string.
_Avoid_: branch, component instance, server renderer

**Server renderer (`ServerRenderer`)**:
A generated function that writes a section or template to the HTML stream. It
does not create a client branch.
_Avoid_: client renderer, branch

**Branch**:
A specialized scope for one live application of a client renderer to a DOM
range. It owns the range and joins a branch tree for ordering and cleanup.
_Avoid_: fragment, component instance, renderer

**Controllable**:
A native element whose value, checked, or open state Marko synchronizes with
bound state (`dom/controllable.ts`). Controllable is the capability; the
`Controlled*` accessors and `ControlledType` are the per-element state, which
is `ControlledType.None` until a change handler binds it. A change handler
intercepts the element's own change (typing, a `<details>` toggling): it receives
the new value, and the element then shows only what the bound state holds. A
reset hands each its default; the reset a submit's patch makes of its form
instead keeps what each controlled element shows, as its default. A
patch's control entry names its writer by the same digit, plus
`InputValueDynamic` and `InputValueAttribute` for an `<input>` value whose client
render passes main's dynamic or attribute default.
_Avoid_: controlled component

**Walk string**:
A compact program that locates nodes and ranges while cloning a fresh branch.

## Streaming and resume

**Chunk**:
A node in the HTML writer's tree of buffered output, not a bundle chunk or Node
stream buffer.

**Boundary**:
The writer's coordinator for a render and for each `<try>` body in it: it
tracks async work, flushes chunks, and aborts with the boundary it is in.

**Resume**:
Applying scope flushes, adopting server-rendered nodes, creating branches, and
running effects without an initial client rerender.
_Avoid_: hydrate, hydration, replay

**Created scope**:
A scope a patch creates from a shell where the live page has none, seeded by
its fills and set up by registered ids (`setup…!scripts…`) in place of a
renderer's setup; a live scope the patch writes into is _paired_. Content the
page registers creates from that renderer's markup with the shell's ids and
no params, or from the renderer alone where it has no setup or params. A
`@catch` creates from its registered renderer, whose setup runs: the patch
stands in for its error; its effects mount as any created scope's. The same
word as a client render's `createBranch`; the patch is just who creates.
_Avoid_: construct, rebuild

**Resume payload**:
Server-emitted JavaScript data and scope flushes for required scope slots,
shared values, and registrations. It is neither JSON nor every server value.
_Avoid_: component state, JSON payload

**Scope flush**:
A resume-payload batch of scope ids and the properties it adds, merged into or
adopted as live scopes.
_Avoid_: fill, partial, payload chunk

**Resume comment**:
An SSR HTML comment associating existing nodes or ranges with scopes and
encoding owners, branches, keys, or await state. `_el_mark`, `_text_mark` and
`_html_mark` write one beside a node; `_resume` names a registration instead.
_Avoid_: hydration marker

**Registration**:
Associating executable code with a stable `_resume` id so SSR need not serialize
its source. It retains client code only when SSR emits the id.
_Avoid_: serialization

**In-order content**:
Content the main stream writes where it renders, holding back everything after
it until it resolves (an `<await>` with no `@placeholder` of its own). Every
effect waits until none is pending, so the client changes nothing while it
streams.
_Avoid_: blocking content

**Reorder**:
Content rendered behind a `@placeholder` and swapped in by the client when it
resolves. Arriving once effects have run, it may find its owners changed.
_Avoid_: out-of-band content

**Ready stream**:
A `readyId`-keyed serialization channel that withholds lazy resume data until
its module and each lazy module enclosing it register, and the payloads it reads
from theirs have run.
_Avoid_: async HTML stream

## Patch protocol

**Patch render**:
A server rerender of a patch page (`template.patch`), streamed as flushes the
live page applies by refreshing values and navigating structure, without a
full page render. What differs between the page's render and a patch render
reaches the template through `input` or `$global`. A value read elsewhere (a
server global, a module variable, a call such as `getFlags()`) is _stable_, so
a patch takes it as unchanged and the page keeps what it shows: reading one
that differs per request is a developer mistake, which patch templates do not
support. Where such a value changed, a debug patch that addresses a node the
page does not hold rejects, naming the cause (`unchangedReadError`): a loop row
or `<if>` branch with no shell, an `<if>` with no marker, or a dynamic tag's
branch or text under a node the page lacks. Other changes keep what the page
shows, unless another write misses a node the page lacks, which rejects unnamed.
_Avoid_: rerender, hydration update

**Flush**:
One payload of a patch render (a sync flush, a settle, a lazy module's
ready data): the shells it ships, then its tree of patches, applied in one
run (`runFlush`) that reports it applied or rejected. A rejection stops the
response. One part way leaves the page _incomplete_: the entries ahead of the
throw stay applied, without the renders and effects they queued. The caller
loads the document in its place, and again if the back/forward cache shows
the page once more; until a load replaces it, nothing is promised of the
page, neither its handlers nor a later patch. A response that fails before
its first flush applies leaves the page as it was. The same word as a normal
render's flush.
_Avoid_: frame

**Patch**:
One scope's part of a flush: the fills it supplies for the scope's holes (each a write or a registered
fill) and
the structural entries it navigates by (a branch, a loop, a child, a setup
envelope), keyed by the accessors resume uses and applied to the live scope
(`patchScope`). A flush's patches nest under their parent's structural
entries, from the page root's.
_Avoid_: partial

**Shell**:
A body a patch may create, as its id with setup ids (setup reading nothing a
patch writes), walks and markup
(`id setup…!scripts…;walks;template`), its walks ending in the set its scopes
join in their owner where a hoist reads through content (`=accessor`, as
`_content` takes it; content the bundle registers keeps its own): registered
by the server module at load and shipped in the first flush that creates from
it, so the client creates the body without bundling its template. Its setup
ids lead with those of each scope its markup composes, a known child's (a
template's `$setup` export), each addressed by its hop (`accessor>id`, after a `>` per
owner up), which sets that scope's owner; an id-less hop (`>a>`) sets only
that. A closure subscriber has one id: among the setup ids it runs its setup
(its `._`, as `_if_closure`'s), where the client contributes the value; under
the setup envelope's `PatchKey.Subscribers` key with its id it resumes it
(main's resume). After the composed scopes' ids, the content the scope always
has leads its own as setup entries (`key=id…`, keyed and applied as a setup
envelope's): each `<await>`'s body (`PatchKey.AwaitBody`, its shell) and `<try>`
(`PatchKey.TryBody`, its body's shell, `@catch` and `@placeholder`). Each such
entry's first id names a shell, which ships wherever this one does. Entries by
accessor do what the client setup does to the scope's elements: the page's
nonce on its `<script>`s and `<style>`s (`PatchKey.Nonce`), a `<style>` tag's
shell rule and nonce (`PatchKey.StyleShell`). Composed scopes' scripts mount
with the created scope's.
The server module holds them as structure (`$setup`, each composed scope's
behind its hop, each entry's shell apart), which `_shells` joins at load.
_Avoid_: skeleton, template string

**Patch URL**:
Where a page's patch is requested, which the integration owns: by convention
the page's path with a final `!`, before the query (`/about!`, `/!`,
`/search!?q=x`), as `@marko/run` does. No page's path ends in `!`, so caches
key a patch apart from its page's document.
_Avoid_: patch path (an id's hops)

**Patch request kind**:
What `patchRequestKind(headers)` reads a request the integration took as a
patch request as (`PatchRequestKind`, the same strings in every build): this
build's patch (`Patch`), which `template.patch` renders, also for a request
without the header (a crawler's, a static host's or a cache's, holding
nothing), or another build's (`Stale`), which the server refuses with a 412
before rendering. A browser's load of the URL as anything but a fetch (a
`Sec-Fetch-Dest` other than `empty`) has none and gets no patch.

**Held-shell token**:
The part of `x-marko-patch` after the build id. It names shells the page holds
and shells a server catch requested to restore the missing body. Shipping
a requested shell marks it held. A document writes the token when it catches,
and a patch ends with a token when the set or status changes.
The token may forget a held shell (it ships again) or a request (recovery
may need a document load). It indexes the shells its server process has loaded, so every
process serving one client loads the same templates (a build contract met by
importing routes statically, as Marko Run does); a template loaded later changes
the index, so earlier tokens read as holding nothing and their shells ship again.
_Avoid_: shell cache, shell manifest

**Render entry**:
A registered signal a patch names for a scope (`_patch_render`, `PatchKey.Render`): a
created scope's setup id where the client contributes its group or settles an
`<await>` from it, or, on any scope
where the group mixes, an entry valued by the writes it reads, which re-renders it
once one changed: a signal's counterpart of a patch's effect entry (`_script`). A
created scope's intersection gets one only where some member isn't passed from a `<let>`
(`_client_guard` per member); otherwise its members' signals render it. Its
registration is the id the main helper takes in a patch build (`_or`,
`_if_closure`, `_for_closure`, `_closure_get`, as `dom/patch` exports them), kept with
its signal.
A **client-settled `<await>`**'s body writes its entries once the server's copy of the
promise settles, as its other writes.
_Avoid_: init, init entry, patch render (the server's rerender)

**Setup envelope**:
A patch's `PatchKey.Setup` and `PatchKey.SetupValues` entries: what a created
scope gets in place of its renderer's setup (seeds, bindings, setup ids). It
applies only to a scope its flush created; a paired scope ignores it. Its
writes, bindings and setup ids apply at once, ahead of the scope's child
scopes, which may read them; its values follow the scope's child entries on the
wire, as their renders may read what those write, except where the client's rows
of a scope a flush may create build from them: there they lead. A write never sets a slot a
value's signal sets, which would then skip its renders: a `<let>` takes its one fill
(**Patch fill**), whose value carries the members its renders read. Where its group
mixes, a filled intersection the scope renders rides the scope's own
`PatchKey.Render` entry, created or paired. A known child's tag variable is wired
from its call site's envelope, by the child's accessor (`PatchKey.Var`), as main's
`_var` wires it: to the call site's scope (a `<define>` body's owner is the scope
declaring it), replaying a value the child returned first (an earlier fill may
reach it), so the wiring's place among the patch's entries does not matter.
_Avoid_: seed block, init payload

**Waiting flush**:
A flush waiting for the lazy modules it writes into to register
(`patches/ready`, `waitFlush`), on its response's token (`PatchResponseProp.Waiting`);
later flushes of the response queue behind it, and a response that stops, as a rejected
flush stops it, empties the token and so discards them. The page is ready once per module: a flush's own load
makes it so unless the module's load entry did, which then skips it (`dom/patch`'s `ready`).

**Structural param**:
A known child's param a branch expression derives from (`structuralParams`),
where it is declared or in a child it is passed to: state in the call site's
expressions (those at the child's tag) hands that structure to the client at
run time.
_Avoid_: upstream of structure, selector

**Param-selected structure**:
A branch around a section (inclusive), or content a call site passes, that a
known child's params alone select (`getParamSelectedStructure`): a caller
passing client state for them hands it to the client at run time, so a read
inside fills only where that caller's group bits say (a fill's `structure`
condition). Content counts by the expression passing it, and by its renderer's
reason where each call guards that reason and every content site is seen
(`getParamSelectedRendererReason`): only those params decide who renders it.
Content a read hands on unseen may render under any state, so any reason for
its renderer leaves it to the client.
_Avoid_: rebuild, rebuilt structure

**Stateful structure**:
A branch body whose branch expression has a state reason (its `BranchExpr`
slot) — state sources, no `$global`, param sources a patch fills —
derived from its branch expression (`isStatefulStructure`), never stored; or a
content or `<define>` body every content site or call renders with client state, a
site counting where a `<let>` passed through each call on its way selects the branch
it renders in (`getContentSiteParams`).
Resumed code re-renders it, so flushes omit its entry and patch renders skip it. A
body only some renders so (`getStatefulConsumers`) is patched structure whose
instances each site or call sets at render: a call by its mask, a dynamic tag or
stateful chain by rendering it unpatched. Either registers its renderer
(`getRendererReason`), a `<let>` holding it included: the client renders it with its
registered renderer, its closures subscribing as registered content's do.
_Avoid_: state-selected, client-owned

**Updates from**:
Which side a param group at a call site takes its values from, as the runtime
reads it from the group's two bits (`getUpdatesFrom`: `UpdatesFrom.Client`
renders, `UpdatesFrom.Server` contributes). The client bit is set by
client state in what the call passes, or in a group of the call's own callers
that it passes on (`getGroupSourcesValue`). Only the group of a
known child's param is decided per call, at render, and only code in that body
reads it (`isCallerParamAt`); analysis knows only sources (state, params,
`$global`), so translate code names those and never decides where a group
updates from.
_Avoid_: ownership, owned (owner is the owner scope); server-/client- as a
compile-time fact

**Hole / filled / unfilled**:
A _hole_ is anywhere client code needs a server value: a site the patch renders
(text, attribute, `<show>` display, branch choice), a scope slot client code
reads (a join's member, an effect's or handler's value), or a `<let>`/`$global`
declaration that reaches every read. A patch _fills_ it: the decision
(`fillsHole`, `isFilledHole`) and the act. It lands by a write where main would
serialize the value (`PatchKey.Write`, `_patch_write`; the same verb as main's
write reason) or by a registered fill (**Patch fill**). The write is the value's
write reason on the instance (`getUnfilledPatchWrite`), a `<define>` body's
params mapped to what its calls pass (`mapBodyParams`), a guarded one where its
caller group leaves the reads unfilled (`_unfilled_if`); and where a content site
renders the content reading it as a client branch (`_client_branch_if`). What the client runs on a filled slot is
named by the scope's entries: its effects' (one list of ids, `PatchKey.Effect`), which
also mounts each in a scope its flush created whose shell names no effect reading what
a patch fills (those the created scope's own render queues list as `QueuedEffect`,
which only re-runs them); a
render, a filled intersection's or an `<if>`/`<for>` closure's; and the walk
over a dynamic closure's subscribed scopes (`PatchSubscribers`). Each runs once a
filled read it depends on changed: one the effect's registration names (_filled
references_), or one a render's or walk's entry carries (`_patch_render`,
`_patch_subscribers`). The html gates
say which side acts on a param group:
`_filled_guard` (a patch fills it: server-sourced, or constant where a created
scope needs the seed), `_unfilled_if` (no patch fills it: the group is
client-sourced, or the read sits in unpatched structure). Translate derives reads no patch can
fill (`isUnfillablePatchRead`), never the gate.
A read is _unfilled_ where client state makes client code run it and no patch fills
it. Where a patch may create structure, the page holds what the patch leaves to client
code there, the values an unfilled read reaches, not what a client render would read:
a `<let>` by its fill (`reachesUnfilledRead`), another value by its seed (`writesSeed`),
a function by the `<let>` it closes over, from which main's `_const` builds it. A fill
runs the `<let>`'s signal, which derives its parts and rests, so reads of those decide it
too. A seed sets only its scope slot, so only reads of the value itself decide it (its
direct aliases', and the functions its own reads build): a part or rest arrives by its
own seed or write, or its caller's render.
_Avoid_: server-side/client-side value, owned read, effect write, capture
write

**Unpatched structure**:
Structure patch renders skip and so never fill: stateful structure, a
branch or loop whose expression derives from a group updating from the client
(not an `<await>` body: its promise settles into the branch its owner made),
a dynamic tag site a patch never pairs, a `@catch` (written once, by the
patch creating it). The html writer tracks it at render
as context (`withUnpatched`, `inUnpatched`) because a child template cannot
see how its parent reached it; the static cases are where `patchFillsSection` fails.
_Avoid_: client-owned structure, client-selected

**Client-settled `<await>`**:
An `<await>` whose promise the client settles: its own state, or one of a caller group
holding the client's bit. A patch render awaits the server's copy as a document render does,
writes no pending entry, and renders the body with the copy's value paired with the live
body, so only what the server owns there is written. A copy that rejects reaches the nearest
`<try>` with a `@catch`, whose entry is then `0`: a page that caught that try keeps its
`@catch`, and any other rejects the patch and loads the document, since a page showing the
body or awaiting its own promise has nothing of the copy's to render. With no such try the
patch fails. A caught try whose body went out pending before the copy rejected leaves that
entry unapplied, as for any `<await>` (**Caught try**).
_Avoid_: unsettled body, client-only value, pending body (`PatchKey.Pending` is a filled
promise's entry)

**Client-rendered compute**:
In a patch render the server computes every value as a document render does, one derived
from a caller group holding the client's bit included: each write of one is skipped by its
own group test, and a known child's input reaches a callee whose own group holds that bit
wherever the caller's value has it. A dynamic tag's name is read before
any group test (a patch picks a renderer by it: its client branches, a lazy module to wait
for), so where it computes on what the client renders alone, directly or through a `<const>`
taking it apart, it reads none (`guard ? 0 : value`, a falsy name rendering no tag; the guard
`_client_renders` on the caller group, which answers 0 outside a patch render).
_Avoid_: fallback, stand-in, nullable read (of a value the client renders alone)

**Caught try**:
A `<try>` displaying its `@catch` after a document, client or patch error.
A navigation that reaches it mounts a fresh catch on another server error.
The page restores the body from a registered renderer or a held shell.
The server supplies a missing shell when the page requests it, when a patch
can create the parent, or on a POST so the form result survives.
Otherwise the page waits for the body to succeed before loading the document,
which resets state outside the try too. Tries the navigation skips keep their state.
_Avoid_: recovered try

**`$global` signal**:
A signal's client work that reads `$global` as it renders (each expression
records the deepest member it reads, as a property alias would), split into a
function the signal calls. A patch build registers it with the members it
reads, each as its keys from `$global` (`_fill_global`), so a patch
changing one re-runs only that work, once, on each scope that ran it. A scope a
flush creates in unpatched structure (a `@catch`, which no later patch pairs) and
whose reads it fills subscribes by a setup id, as a document's does on resume. A
closure of a `$global` value alone ships no scope set: a reader in unpatched
structure subscribes by its resume id, on a page as it resumes and in a created
scope by its setup (`_patch_subscribe`), so the owner's write or re-run walks
it. Work reading under the same keys shares one signal; a script keeps its own, so it
runs again only when what it reads changes. One that also reads other values is
their intersection with its keys, numbered as any intersection, and its registration
(`_fill_global` and the others) takes that render id, so main and a patch render it
once per run.
A loop's rows reading one share a
single subscription on the loop's owner (`_fill_global_for`, or
`_fill_global_path_for` for a member path), which walks the rows on a change,
so a row the client creates subscribes to none. Client code, content a `<let>`
holds included, reads `$global` as main's does: only the `serializedGlobals` keys,
which every patch sends. A value passed in (an input, a closure such as a
`<const>` of it) is a server value a patch fills. What the work reads keeps the
`$global` source, whose consumer says how the key reads it: a value only the
work reads, and any owner link (client code reads `$global` from its object,
never through one), are written only under unpatched structure where a patch
fills the section; a join's state member, whose partner a patch writes instead,
and a closure of a section the key's change creates are written on every page.
A function or content read only on a changed key (`isGlobalOnlyRead`: the
ungated group alone writes it) registers on the client by its pure helper
(`_register`, `_content`), so the client code that creates its unpatched
structure keeps it; in patched structure the patch fills the hole or renders the tag, content from
its shell. A patch writes a value only a re-run reads only into unpatched
structure it creates, whose registered content links the bind and write
patchers.
_Avoid_: part, global part, `$global` join

**Stable**:
A binding or expression with no sources, so fixed for its scope's lifetime: a
constant, an `<id>`, a `<define>`'s renderer. A fill of a stable value
only seeds a created scope, with the flush's own copy: an object or `<define>`
there is not the page's, so an identity check against the page's (`===`,
`includes`, a `Map` key) fails. Patches don't keep that identity; compare such
values by key.

**Paired structure**:
A loop or branch whose expression is stable (its group's mask is `0`), outside
structure a flush creates: its scopes stay, so
the patch renders its body as paired (`withPairedBranchId`, not creatable), ships
no shell, and a paired branch with nothing filled ships no entry. Outside such
structure an `<await>` body whose promise the client settles, or that always
pairs, renders paired too (`pairedBranch`): no flush creates it.
_Avoid_: static branch, frozen rows

**Branch path**:
The root section and every section below it crossing no dropped content and
no `@placeholder` (`enclosing.branchPath`). Outside stateful structure, its text
and attr holes are filled by direct patch writes (`patchFillsSection`), a `@catch`'s into the
scope its flush creates.
_Avoid_: capture path, patch section

**Patch fill**:
A fill lands one of two ways. It runs a registered _fill_ only where the hole
is state a server value keeps reaching: a `<let>`'s declaration, which reaches
every read; a dynamic tag's variable (both `PatchKey.Fill`); or `$global`'s
per-read setup (`_fill_global*`). Every other fill _writes_ the slot
(`_patch_write`, `PatchKey.Write`). A `<let>` takes one fill (`_patch_let`, run by
`_fill_let` or `_fill_let_change`) unless its value reads client state, which
makes it the client's: a controlled one's, while its handler is set, sets it on
any scope its group fills, as it reflects its value, and its controller
re-rendering that value in a created scope takes only the handler; any other
initializes a created scope from its setup envelope.
_Avoid_: deliver/delivery, forwarder

**Client branch**:
Content a content site renders instead of the patch: one that updates from the client
(a tag client state names, unpatched structure) skips it, and the flush reports the
content (`addClientBranch`); a dynamic tag whose renderer is a template renders as
a client branch the content the compiler names for it. A write the branch reads
is guarded by `_client_branch_if`.
_Avoid_: withheld content

**Filled intersection**:
An intersection of two or more params, one a caller passes, whose every read the patch
leaves to a hole it fills or an effect its entry re-runs, through any `<const>`
of it (`isFilledIntersection`); not where each call of a `<define>` body passes a
member client state, unless a member reads another intersection. Where its group is
server-sourced on the instance the patch fills its holes; where the group mixes the
client re-runs it, by the scope's render entry, created or paired
(`_patch_render`), unless each member it ships re-runs it by its own fill, and a
member the client's side needs is written in place on its slot.

**Marked write / marked bind**:
A live scope's write (`PatchKey.MarkedWrite`) sets the slot and, only when the value
changed, records the response in the slot's _change mark_
(`AccessorPrefix.PatchChanged` + accessor), which the reads its entries carry and
its registrations name check (`readChanged`). A created scope's setup writes go
plain (`PatchKey.Write`), since nothing it holds has run. A bind (`PatchKey.Bind`) sends a registration with owner
hops; on a page linking `patches/marked-bind`, where a holder compares a function's
identity, it keeps one function per owner and registration (`AccessorPrefix.BoundFn` +
id on the owner scope, filled as resume revives one), so it marks only a new function.
Here, as everywhere in the patch protocol, _bind_ means a registration attached to its
owner scope (an owner-bound entry), not main's two-way binding (`:=`).
_Avoid_: dirty flag, version (a mark names its response)

**Filled references**:
The bindings a registered function or an effect references that a patch may fill
(`getFilledReferences`, `getEffectReads`): an effect's are the values it reads; a scope-bound
function's are its dependencies. A function's dependencies are main's: what the signal for its
expression root (`exprRoot`) depends on,
the root's referenced bindings, so a merged group's (a controllable's value and change handler, a
`<let>`'s value and `valueChange`, a dynamic tag's attributes) and never a lazy read (`isLazyRead`:
a read in an expression only ever invoked, as a handler's, or a function's read of the value its own
expression computes). Main makes the function anew whenever that root re-evaluates. A patch sends
the filled references its body reads (`getFnReads`) as values of its closure scope: the page holds
each and a patch writes it as it writes any value the function reads, ahead of the binds reading its
mark. The others (a server value that only chooses the function, another attribute of its merged
group) are never sent; they decide only that a patch binds the function, so one choosing another
registration reaches the page. A bind makes the function anew only where its owner records none for
its registration or a filled reference its body reads changed in that response
(`patches/marked-bind`). A bound function reads the live scope whenever it runs, so it computes
with current values whichever function object it is; its identity is otherwise unspecified. A patch
keeps it where main makes it anew on a dependency its body doesn't read, and a bind back to a
registration hands back the function the owner recorded for it, even if a filled reference its body
reads changed while another was bound. Client state is on the page already, and a value with no
sources never changes. Nothing is sent
for a function no bind makes anew from its dependencies: one reading no scope is hoisted, the patch
runtime rebuilds one bound with render-only locals from those locals on every bind (`resolveBoundFn`
in `patches/marked-bind`, `makeBoundFn` in `patches/bind`). Nor for one whose expression root
depends on client state: a patch reaches it only by re-running that expression, never by binding it,
and the client makes it anew there. Nor for one an uncontrolled `<let>` holds (`initialValue`): the
`<let>` keeps its first value and never takes the new function. One reading client state only when
called, in an expression the server renders, has its server values sent like any other, or a patch
choosing another function would leave the page running the old one. A registration names the
filled references it reads as reads, a function's those its body reads (`getFnReads`), keyed
`id read …` (`_bind_resume`, `_script_patch`, or `_fill_global_script_patch` for a `$global`
script): a bind of a function makes a new one only as above, and an effect's entry re-runs the
effect only when one of them changed in that response. So an effect
re-runs only when a value it reads changes identity, as in a client render, except an object or
array a patch writes, which is new on every patch (`same_input_divergence`); never on what that
value derives from, nor on a function's own references (its bind makes it anew). A bound function is
shared per owner and registration (marked bind).
_Avoid_: written references, written captures, live function, live bind, held function

**Patch pairing**:
How a patch treats a dynamic tag (`PatchPairing`, `renderDynamicTag`): `Render`
pairs the live branch and renders the tag; `Skip` leaves it to the resumed page,
whose renderer is the client's, as is a created scope's where its renderer ships no
shell; `Keep` pairs it keeping the live branch, so no entry ships; `Setup` renders it
into the setup only a created scope applies.

**Param group sources**:
Per reason group at a templated call site (`getParamGroupSources`): the
call site's expressions for the group and their sources, function-body
reads included (`getPassedSources`). Unlike the reason of the group's slot,
they keep a `$global` read alone. Translate composes group masks and
admission from it.
_Avoid_: group feeds, group ownership, provenance, feed/feeder for a source

**Owner-bound entry / bind reference**:
How a flush ships a registration bound to a scope. A value that is one,
bound to the site's scope or an owner up its chain, rides an _owner-bound
entry_ (its id and hops up) that resolves to the registered value as it
applies. Any other is a _bind reference_ `_(path, id)`: the scope's links
down from the page root (loop items by index), walked once its flush applied
(or by a call ahead of that) and kept; one into a body the document still
streams walks behind the entries waiting there. Content resolves to its
renderer. Both ride `patches/bind`, which the module
registering a scope-bound value imports, and a module links where content with
no client renderer, built from the shell a patch ships, reaches a retained input.
A dynamic tag naming known templates can keep the content's closures for a
client render even when those templates only use the content as a tag name.
In that case the patch needs no bind for it.
_Avoid_: bind table, bind source, bind 0

**Patch-keyed node**:
A dom node the writer emits a patch entry keyed on, so its marker or scope ref
is written beyond what its reason says: always for a known tag's child scope
ref (`isKnownChildNode`, `patchFillsSection`) or the marker of loop rows a flush
pairs (`isLoopBody`, `patchesBranchesAt`), and by the caller groups of the values
a flush writes for a node rendering them (`rendersValue`, `fillsHole`). Analyze
records what the template renders there; the patch module concludes once per
analysis which slots are keyed (`isPatchKeyedSlot`) and what that adds to their
write reason (`getPatchKeyedReason`, `getSlotWriteReason`). Being keyed is no
reason, so it never makes a template a root, wires a tag variable, or registers
a subscriber.
_Avoid_: anchor (a DOM reference node), patch record, paired reason

## Compilation modes

**Output mode**:
`html` emits streaming SSR and resume state; `dom` emits client code.
_Avoid_: entry mode

**Entry mode**:
Unset emits a normal module, `page` a top-level bootstrap, and `load` a lazy
ready notification. Deprecated `output: "hydrate"` aliases a DOM page entry;
Marko 6 still resumes.
_Avoid_: output mode, hydration

**Root**:
A template a page entry imports: the topmost template with client work, or
with resumes the client's own code revives (a registration, or a state-backed
or `always` reason). Everything below a root arrives through its imports. An
entry that initializes the runtime imports every root. A param-only reason is
never a root's own (the parent passing it client state already bundles the
template).
A patch page always initializes. In a patch build a registration whose value
lands in a `<let>`'s initial value, or a template passed in an unknown tag's
input, is its template's own: a patch writes it with no client caller to load it.
_Avoid_: linked page, unlinked page, scriptless page (as a bundling state)
