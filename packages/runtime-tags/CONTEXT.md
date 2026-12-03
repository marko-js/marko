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
A section its callers render in place (`isKnownChild`): a template's root, or
a `<define>` body its direct calls render. Text beside its edges is its
callers'.
_Avoid_: inlined section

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
does not mean only `<let>` values. The record also carries `global` (a `$global`
read) and `always` (read whatever changes).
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
a dynamic tag's name). An alias (`<const/b=a/>`) is no read, so `a`'s readers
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
unless a change handler has since been set.
_Avoid_: first value, init (for a `<let>`'s value)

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
_Avoid_: dependency array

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
_Avoid_: serialization flag, serialized value, conditional reason

**Param reason group**:
A param set a template's call sites report as two bits (`paramReasonGroups`),
built from what each write reason leaves guarded. The list is the
template's interface to its callers, fixed at analyze exit.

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

**Shared scope**:
The branch a `<shared>` tag's content renders into, once per render. It is kept
with the render's `$global` by the tag's id and `key=` and owned by no caller: a
caller is a scope whose `<shared>` tag found it, and its `<return>` reaches each.
_Avoid_: store, singleton, context

**Controllable**:
A native element whose value, checked, or open state Marko synchronizes with
bound state (`dom/controllable.ts`). Controllable is the capability; the
`Controlled*` accessors and `ControlledType` are the per-element state, which
is `ControlledType.None` until a change handler binds it. A change handler
intercepts the element's own change (typing, a `<details>` toggling): it receives
the new value, and the element then shows only what the bound state holds.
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
_Avoid_: linked page, unlinked page, scriptless page (as a bundling state)
