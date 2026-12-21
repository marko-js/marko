# Fine-grained reactivity, tree-shaking, serialization, and resume

Marko 6 compiles one dependency graph into four coupled outputs: the retained
DOM module graph, SSR scope payload, DOM/range markers, and lazy ready streams.
Optimize them together: removing one serialized byte is irrelevant if it retains
a large client helper; removing a bundle root can erase signals, runtime imports,
template modules, payload, and markers transitively.

## System in one pass

1. `sections.ts` divides the template into independently rendered **sections**.
2. `bindings.ts` models values as **bindings**; `references.ts` tracks reads, writes,
   aliases, properties, closures, hoists, and what derives from them.
3. At program analyze exit, `finalizeReferences()` (`finalize-references.ts`) resolves
   sources and prunes unused bindings, `solveReasons()` propagates serialization
   requirements, and `allocateIds()` canonicalizes intersections and allocates dense
   per-section ids.
4. `signals.ts` groups work by its exact binding set and emits the smallest
   executable **signal**.
5. `reasons.ts` and `solve-reasons.ts` work out when client code
   reads each scope property, marker, section, or registered value after
   resume; `write-guard.ts` turns that into what the server writes.
6. DOM output supplies mostly pure, tree-shakable signals/renderers. HTML output
   writes only the state and markers required by retained client work.
7. SSR serializes registered ids instead of function source. Resume applies
   scope flushes, attaches them to existing DOM, rebuilds branches, then runs
   effects—no initial client rerender.

## Tree-shaking and resume registration

Fine-grained tree-shaking is the outer architecture. Generated DOM code uses
small named imports and `/*@__PURE__*/` constructors (`translator/util/runtime.ts`).
Rolldown can remove an unused signal/renderer, then its helpers, imports, module,
and chunk-mates.

Executable values named by SSR must instead be registered under stable ids via
`_resume`, or `_resume_scoped` for a value bound to a render's scope. Explicit resume-capable helpers include `_var_resume`, `_el_resume`
and `_hoist_resume`; `_template`, `_content`, `_script`, and some closure
helpers register internally. Direct registration is a retention root, and a
`_content` emitted without the pure annotation is one too.
A pure constructor may register internally and still disappear when unused: the
registration matters only if SSR emits its id. Too much registration retains
dead client subgraphs; too little breaks resume.

The optimized Rolldown output is authoritative. `__tests__/utils/bundle.ts`
builds page/load entries, records module `renderedLength`, and measures minified
and Brotli size. Inspect optimized `dom.bundle.js`, chunk placement, and
`sizes.json`; raw compiler output does not show transitive retention.

## Patch protocol

With the `patches` compiler option a template also answers a navigation with
a patch render: a server rerender whose patches apply to the live document
instead of a new page. `CONTEXT.md` defines the terms (patch render, flush,
patch, fill, structural param, shell).

- **Updates from.** Every write carries the group bits the caller set
  (`_set_scope_reason`, read by `_scope_reason`): two bits per param
  group, client and server. A page render writes what any contribution
  can change; a patch render fills the holes of server-sourced groups with
  bare values (writes) and leaves unpatched structure to the resumed page, which the
  server keeps current through fills (`_fill_*` in `dom/patches/signals.ts`, keyed by
  `getPatchFillKey`). `translator/util/patch/` decides per binding what a
  patch fills, writes or leaves alone (`refresh.ts`, `structure.ts`,
  `decisions.ts`).
- **Flushes.** `html/patches/writer.ts` (`PatchRenderState`) collects a flush's entries into
  one nested tree of patches rooted at the page root; scope ids never ride
  the wire, a patch nests under its parent's structural entry. Each flush
  is one line and one expression, which `joinFlush` asserts in debug;
  `dom/patches/apply.ts` evaluates it as an arrow's body.
- **Applying.** `dom/patches/apply.ts` walks each patch beside its live scope and
  dispatches each entry by its key prefix (`PatchKey`, debug spelled
  `Patch<Kind>:`) into `patchers`, one `dom/patches/*.feat.ts` module per kind,
  imported only where a template emits that kind. A scope a flush creates
  also applies the entries of its setup envelope (`PatchKey.Setup`). On a live
  scope a write marks its slot only when the value changed (`!==`, as main's
  `_const` compares), and functions and effects invalidate by one check
  (`readChanged`) over the marked slots their registrations name, their
  referenced bindings a patch fills (`_filled_id`): a bind
  makes a function anew, and an effect's entry re-runs it, only on such a change.
- **Shells.** Structure a server-rendered branch expression decides (a
  branch, a loop body, a dynamic tag's content) is created client-side from a shell: the section's
  template and walk plus the register ids a fresh scope runs, decided per
  template at analyze exit in `translator/util/shell.ts` (a caller composing
  a child's root reads that decision) and registered by the HTML module
  (`_shells`). A flush ships each shell it needs that the token
  does not mark held, once per response, with the shells its setup entries build from: the
  content every scope created from it has, an `<await>`'s body and a `<try>`.
- **Pairing and rejection.** Branches, loops, boundaries and children pair
  on their resume markers; anything a matched build cannot pair throws,
  and the caller falls back to a full navigation. A flush that
  writes into a lazy tag's render waits for its module, like the document's
  ready channels (`dom/patches/ready.feat.ts`), on its response's token, so a
  stopped response leaves none waiting; a module that fails rejects a response
  with a flush waiting on it. Its load makes the page ready once, unless
  the module's load entry did first (`dom/patch`'s `ready`).
- **Caught tries.** When a navigation reaches a `<try>` showing its `@catch`,
  another server error replaces the catch. A navigation that skips the try
  leaves it alone. A server catch requests the missing body shell in the
  token. A registered renderer, a held shell or a requested shell lets the
  server send `[patch, ids]` for in-place recovery. A POST or a try inside
  structure a patch may create also sends the ids. Shipping a shell changes
  its token entry from requested to held. During in-place recovery the placeholder
  takes the catch's place until the body settles. Other bodies send
  `[patch, 1]` while pending and `[patch]` on success.
  A caught try waits for that success before loading the document. A try
  still showing its body rejects a `0` catch entry (see **Client-settled
  `<await>`** in CONTEXT.md). The client distinguishes the body from a catch
  by the catch renderer the document writes with the try's marks before
  the body settles.
- **Client throws.** A throw from what only the browser renders (client state
  a fill seeds, which the patch render skips) reaches the nearest `@catch` as a
  throw in a `<try>`'s setup does: nothing more of that body's patch applies,
  and which of several throws it shows is unspecified. `patches/catch` wraps
  the fill patcher, which a bound fill goes through too, and the child patcher,
  whose `<try>` body entry (or a streaming body's own) routes the throw. A
  protocol error is a patcher's, so the flush still rejects; the only protocol
  step inside the fill wrap is a fill's key lookup.
- **Timing.** Like a reorder, a flush arrives after effects ran and may find
  its owners changed; the group bits decide what it writes. A caller
  installed from an effect, as `@marko/run`'s router is, never applies one
  while in-order content streams, since that content holds every effect.
- **The submitted form.** Where a template renders a `<form>` (the
  `patches/form-reset` feature), a `patch()` started in a submit's dispatch resets
  that form (`resetSubmitted`) after the flush that applied its content, when a
  document's stream would have brought it: a form in the main stream after the
  first flush, one in an `<await>` body after the flush settling the body
  holding it (whether or not its own scope had an entry), and a response with
  no flush, its page unchanged, as it ends. Its uncontrolled fields show the
  defaults the patch wrote, and each controlled field first takes what it shows
  as its default, so it keeps it and no change handler runs. A patch that fails
  or stops before that flush resets nothing, nor does any other navigation, and
  a fresh `<form>` the patch rendered in its place needs none. The page knows
  the form from `window.event`: a router calls `patch()` inside the submit's
  dispatch.
- **Transport.** `patch($global, signal)` gives a navigation's request headers
  and the apply for its response, which the signal stops. `x-marko-patch` is
  `<build>` until the page holds a token, then `<build>;<held-shell token>`.
  The integration names the build once with `setPatchBuild`. The document's
  render data gives the client that same build. A page's
  patch has a URL of its own, which caches key apart from the document's and
  the integration chooses: the recommended convention, `@marko/run`'s, is the
  page's path with a final `!` (`/` → `/!`, `/about` → `/about!`,
  `/search?q=x` → `/search!?q=x`), at which no page's path ends (its static
  build writes it beside the page's HTML at its path with `.js`, `/about.js`,
  for its router to request instead). A server reads a request it took as a
  patch request by its URL with `patchRequestKind(headers)`: another build's (`PatchRequestKind.Stale`) is answered before running
  anything, an uncached 412 with no body; its own, or one without the header
  (a crawler's, a static host's, a cache's, holding nothing), is
  `PatchRequestKind.Patch`, rendered with `template.patch(input, headers, request.method)`.
  A POST includes the setup to restore a caught try, preserving the form result. A
  browser's load of the URL as anything but a fetch (a `Sec-Fetch-Dest` other
  than `empty`: another site's `<script src>`, an iframe, a navigation) has no
  kind and gets no patch. `patchResponseHeaders(kind, response)` gives the headers to set on its answer: the 412's `no-store`,
  or, once the route has answered with `response` headers, the patch's type
  with `cross-origin-resource-policy: same-origin`, so no other site's page
  loads it, and the caching the route names, `private, no-store` where it names none,
  and `vary: x-marko-patch` after the route's own where the route names its
  caching, even on the first request. Its `content-type` is the
  patch's, which the integration sets on the patch alone: an answer other than
  the patch (the route's redirect or error) takes the caching and keeps its own
  type. `@marko/run` calls it once, after its handlers and middleware. The
  body opens with a line naming the build, which the page checks (a static
  host sends no header), then one flush per line; a `;` line carrying the
  token ends a response that changed which shells the page holds or requests. Nothing
  else marks the end: a cut stream fails its read, and a render that throws
  aborts it.
  `apply(response, onCommit, onApplied, onEnd, onFail)` reads the body's lines
  as flushes: `onCommit` right before the first changes the page, `onApplied`
  once each flush has applied, with anything it waits on (a lazy module, a body
  the document still streams), `onEnd` once the body ended and all applied, and
  `onFail` for a response that is no patch (one whose type is not JavaScript
  included), a failed flush or a cut stream. A
  later `patch()` ends the response. `@marko/vite` names the build
  (`@marko/vite/patch`); `@marko/run` sends the headers and decides what a
  failure loads.

Each flush runs as the document's resume scripts do: a script element
carrying their nonce, whose thunk the flush applies, so a nonce CSP needs no
`unsafe-eval`. The nonce is the live `$global`'s `cspNonce`, which a page
always serializes. A flush the page's CSP refuses leaves no thunk and fails
like any other; debug builds warn which nonce the policy must allow. A patch
render ships no nonce of its own (`_patch_nonce`, `getPatchGlobal`): a
script's or style's spread entry skips `nonce` so the live element keeps the
page's. A created scope's shell names its scripts and styles in a setup entry
(`patches/nonce`), which gives each the page's nonce before it connects, as a
client render's setup does; a browser still runs no `<html-script>` a patch
creates.

## Compiler model

Terms live in [CONTEXT.md](./CONTEXT.md); start here:

| Area                 | Primary code                                                                                          |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| Compiler graph       | `translator/util/sections.ts`, `bindings.ts`, `references.ts`, `finalize-references.ts`, `signals.ts` |
| Serialization policy | `translator/util/slots.ts`, `reasons.ts`, `write-guard.ts`                                            |
| DOM scopes/ranges    | `dom/scope.ts`, `dom/renderer.ts`, `dom/control-flow.ts`                                              |
| Streaming/resume     | `html/writer.ts`, `html/serializer.ts`, `dom/resume.ts`                                               |
| Lazy entries         | `translator/util/entry-builder.ts`, `html/writer.ts`                                                  |

Analysis tracks reads per expression (`references.ts`). A tag may _merge_ its
attribute expressions into one (`mergeReferences`), or _drop_ an expression
neither output will emit as written (`dropNodes`: an attribute, spread or
attribute tag the child never reads, an unread pure value, an alias `<const>`'s
value, or a spread of a known object, written as what it reads). A merged
expression is never dropped and a dropped one never merged. Both outputs write a
read of an alias or destructured part as what it reads through, keeping the
author's member chain; HTML declares a pattern of an aliased value only where it
holds a rest, as written. Content the child never reads, a tag's or an attribute
tag's, is dropped whole (`dropContent`): its expressions are untracked and its
sections marked `Section.dropped`, so reads later recorded in them are not kept.

`finalizeReferences()` is the center of analysis. It resolves each expression to
canonical bindings, separates constant/live/hoisted/lazy reads, prunes unused
property paths, computes transitive `Sources`, and finalizes known-tag contracts;
`solveReasons()` then propagates owner/closure/branch/effect/registry
requirements, and `allocateIds()` collapses eligible intersections. Safe
invoke-only reads avoid subscriptions but set `hasLazyReads`: the current scope
slot must still survive for later invocation.

During analysis the Tags translator numbers registrations from zero in each
template. In optimized builds, `getTemplateId(config, filename, index)` appends
the index to a known template's short id. For a template outside the ordered
list, it hashes the normalized path, a NUL and the index together. Debug ids
show the operation and any names before the same index, as in
`tags-child.marko/effect/input_name#1`. Two sections can act on the same
binding, so the index identifies the registration within the template.

The translator stores the id on the section, binding, function or tag that
owns it. Both outputs read those ids. Importers read an exported function's
registration from its declaring template.

### Reasons and write reasons

Analysis records **reasons**: the `Sources` whose changes lead client code
that runs after resume to read something; absence means nothing does. They
stay lossless: `always` reasons keep what they read, and consumers decide what
to drop. Translate reads a slot's reason as its **write reason**, what the
server writes:

- `always` (`ALWAYS` alone for a value read for its own sake): unconditional.
- Contains state: unconditional for SSR; client-changeable state requires its
  resume path for every instance.
- Parameter-only: guarded per call site by the guard passed from the parent.

Reasons live on slots (`slots.ts`), and a registered function keeps its own on
its extra. A slot is a place in a scope (a property, a marker) or a decision a
guard makes, owned by a binding or a section. A scope is written when any slot
in it is, so a section's reason is the join of the slots' in its scope, derived
and never set directly, while each slot is still written under its own guard.
They originate at client-observable roots—state, effects, handlers/registered
functions, closures, hoists, control-flow identity, DOM getters, tag variables,
and stateful derived bindings—and propagate backward through aliases/reads and upward
through owners. Back across a call, state survives only from outside the body the call
renders (`getStateSurvivingCall`): the body's own belongs to that call's instance, so a
mapped reason reads it `always` and a tag variable is its own source for it. Intersections cross-propagate because all members must exist
when their combined work becomes relevant. Reasons that follow others
(intersections, closures through registered content, registered functions,
known-tag param groups) are solved together, repeating until none moves; every
write merges, so they only grow and cycles settle.

Across known tags, `ensureReasonGroups()` builds each child's param
reason groups: the param sets its call sites report as two bits. The parent
calls `_set_scope_reason(...)`; the child consumes and clears it with
`_scope_reason()`. HTML runtime encoding is one value for plain and patch
templates: two bits per group at `1 + 2 * group` (client contributes, server
contributes; a dynamic guard shifts into its place), a keyed object of group
values past fifteen groups, or none. A plain template reads any contribution as
"write"; a patch template reads the two bits as where the group updates from
(`_write_if`, `_filled_guard`, `_client_guard`), and a render kind gate
(`_page_render`) tells a page render, which writes resume data, from a patch,
which carries fills alone. `write-guard.ts` emits/shares `_write_if` and
`_write_guard` calls.

### Signal lowering

Compiler signals are keyed by `undefined` (setup), one binding, or a canonical
intersection. They accumulate derived forwarding, renders, effects, closures,
and storage. Lowering removes empty signals, aliases one-hop forwarders,
uses `_const`/`_let` only when storage/dirty checking is needed, uses `_or` for
remaining intersections, and registers only resumable effects/functions/
renderers. DOM and HTML translation consume the same graph; disagreement often
appears only on the first post-resume update.

At runtime, `_const` stores on identity change, `_let` distinguishes render-time
propagation from external writes, `_or` counts intersection arrivals per
generation, closure helpers notify live child scopes, and `_script` queues
effects. `dom/queue.ts` deduplicates pending signals in scope slots and uses
`runId` as the generation boundary (resumed scopes start at 1, client work at 2).

### Render order

Each heap runs the smallest pending `scopeKey * 1e6 + signalKey` first. At a
given scope key, a setup throw precedes unkeyed renders, then bindings run in
id order. A branch with its own heap runs as one unkeyed render in its owner's
heap, so its return value reaches the variable's readers in time.

Ordinary renders use priority zero. Later work uses `priority * 1e9 + position`
as its scope key. Load completions and awaits share `lateRenderPriority` (1).
Load completions take position zero because scope ids start at one.

| Scope key                                   | Pending work                                                  |
| ------------------------------------------- | ------------------------------------------------------------- |
| Scope id or a reserved position in the walk | Ordinary renders, including inserting a loaded tag            |
| `1e9`                                       | `queueLoaded` completes the load's count from its `<try>`     |
| `1e9 + scopeId`                             | `queueLateRender` settles an `<await>` or completes its count |

Resolving an `<await>` can queue ordinary renders. They run before its count
completes so a nested `<await>` can keep the placeholder open. Effects run
after the renders, in no guaranteed order, and read the final DOM.

## SSR payload and DOM adoption

`writeHTMLResumeStatements()` (`translator/util/signals.ts`) emits only reasoned
accessors; narrower property reasons get narrower guards. `_scope(id, partial)`
updates the canonical server scope and current channel. Passive values
ride an existing scope flush without forcing one. Empty scopes are omitted and
numeric gaps compact monotonically allocated scope ids.

`html/serializer.ts` emits JavaScript expressions, not JSON. It preserves shared
identity/cycles across stream flushes, scopes (`_(id)`), registered factories
(`_(scopeId, registryId)`, or `_._[registryId](_(scopeId), locals)` for content
carrying attribute tag `<for>` params), collections, typed/async values, and
deferred mutations. A `Reference` records the first buffer position and parent/accessor
path. Long strings share an id only within one payload. A later flush or a lazy
channel writes the string again because the client may have edited its field.
Payloads of scopes alone return their scopes array. Payloads with trailing
assignments apply it through the context and end in `0`, preventing an
arbitrary final value from being mistaken for scopes.

DOM association has two encodings:

- DOM **walk strings** (`translator/util/structure.ts`, `dom/walker.ts`) locate nodes
  when cloning new client branches.
- SSR **resume comments** (`html/writer.ts`, `dom/resume.ts`) attach existing
  nodes/ranges to scopes and reconstruct owners, branches, keys, and await state.
  `<html>` and `<body>` take none: their end tags stay in the stream trailer,
  after the last walk, and their scope flush writes them as
  `document.documentElement` and `document.body` (`_document_element`,
  `_document_body`).

Unread static DOM needs neither accessor nor marker. Single-node/only-child
proofs reuse existing nodes/parents; `<!>` separates otherwise ambiguous dynamic
text/ranges. Resume applies available scope flushes, resolves registered values,
visits comments, reconstructs branches, and runs effects with `isResuming = 1`.

The inline walker and the entry share a registry keyed by render id.
Both ids must start with a letter or underscore, contain only letters,
digits and underscores, and avoid properties of `Object.prototype`. The
compiler checks the configured runtime id. Debug builds check caller-supplied
ids when rendering, mounting or starting the DOM runtime.
The entry snapshots the own keys before installing its hook at `$` for
later renders. The debug DOM entry checks for duplicate and overlapping ids.
Each debug registration carries the previous value so two fragments arriving
before the entry cannot silently overwrite one another. A finished render can
be replaced with a new one using the same id.

When the first walk is also the last and there are no reorders, the
inline script collects only visits and writes the resume data. It then
calls the entry hook and immediately invokes the returned callback. If
the entry has yet to load, its initial scan does both steps instead.
All other cases use the walker, which advances to each calling script on
`w()`. The final `w(1)` releases the walker, even when the last chunk
contains no effects. For a class page, the outer writer signals completion
when the class stream finishes, even if the last write is static HTML.
A lazy channel that never loads keeps the lookup for the life of the page.
Once lazy channels and deferred visits drain, the
render drops its resume callback so its scope lookup can be collected.
A patch page keeps its live root on the render. A patch follows links from
that root, including the owner the document wrote for content rendered
outside its defining scope. It never needs the original scope lookup.
A pending placeholder keeps its callback until completion or branch teardown.
After the last visit, entries with branch support drop the marker and
counter lookups, the reorder callback and its script table.
A pending counter already captured its own script during the walk.
The reorder script releases both references to the start marker, since
its detached parent holds the removed placeholder until resume finishes
with it.
Embeds retain their scopes for cleanup when the anchor disconnects.

Resume visits branch markers only in a bundle that enables branches, which any
retained `_if`, `_for`, `_show` or dynamic tag runtime does (`withBranches`).
An unconditionally written branch whose condition reads state with a resumable
writer (an assignment in a resumed effect or registered function, or a child's
`<return>`, whose tag variable resumes its signal) keeps its own runtime, so its
owner links from its branch marker; any other branch's owner comes from the
payload, as no template can see whether another one enables branches.

## In-order content and effects

In-order content holds every effect written before it, including those of
reorders that swap in meanwhile and of lazy content's ready batches, and
releases them with the chunk that completes it (`Chunk.flush` in
`html/writer.ts`). Nothing runs on the client, so nothing can change, while
in-order content streams: it resumes exactly as the server rendered it and needs
no reconciliation. Only content that can arrive after effects ran, a reorder
once the main stream completed or ready-stream data, may find its owners
changed; an `<await>` value deferred until its branch exists
(`_await_promise`) and a late closure subscriber's resume effect (`_subscribe`)
cover it. That subscriber renders only for a change its owner notified meanwhile
(`_closure` marks the owner's subscriber set), never for a value merely serialized,
so it reads exactly what a live update would, which reasons provide.

## Lazy entries and ready streams

A normal interactive page entry imports its template graph and initializes the
DOM runtime; a server-only page links assets without shipping it
(`translator/util/entry-builder.ts`). `import ... with { load: ... }` instead
creates a load entry and stable `readyId`. Client implementations register when
that module loads, then `ready(readyId)` permits its data to run. An entry
that reaches such an import also imports `dom/lazy.feat.ts` ahead of `init`, so
resume keeps the lazy content's markers until its module walks them.

Lazy state cannot enter the main stream before its registered code exists.
`writeWaitReady()` renders into `render.b[readyId]`; the serializer records
ancestor-channel dependencies. An embedded render uses the same protocol under
`render.e` so it can be identified before its entry runs, even when the first
flush has visits but no payload. If an embed starts the runtime first, page
renders wait for the page entry to register its effects and call `init`.
The first embedded visit starts the shared
observer, which disconnects when the last embed is removed. Only embedded renders put
their scope lookups in that observer's map. A page releases its lookup when its
stream and pending work finish, even if an embed remains mounted.

A batch may read an ancestor channel's data or
name code an enclosing lazy module registers (content, a function or a template
passed down), so it waits with an object naming each lazy module on its
channel's `parent` chain and a position: how many payloads that module's stream
must have run, those written so far where the batch reads its data, else none
(its module has loaded). A position counts only payloads written before the
wait, so no wait depends on itself, even across a lazy import cycle, and a
stream writes a module's wait again only once it rises. `ready()` processes to
a fixed point because one channel can unblock another.

The writer emits ready batches in serialization order, even if the containing
DOM is waiting for a swap. Later batches can read earlier data without waiting
for a removed branch. The reorder script appends the effects to the
channel at the swap, alongside the asset triggers. A lazy load that completes
the swap resumes in a separate microtask so input controls initialize from
the server DOM even if the load raised an uncaught error.

## Modes and verification

- Outputs: `html` writes SSR/state; `dom` writes client code.
- Entry modes: unset for a normal module, `page` for a bootstrap, and `load` for
  a lazy notification. Deprecated `output: "hydrate"` aliases a DOM page entry;
  tests also build a `csr` fresh-render entry.
- Lifecycle phases: fresh render clones/walks/setups; resume
  adopts/merges scopes/effects; updates dirty-check/queue.
- Debug uses readable accessors/assertions; optimize remaps production modules
  and proves actual encoding/tree-shaking. `.debug.ts` pairs must match exports.

Testing commands and fixture anatomy live in `AGENTS.md`. High-value examples:

- `title-counter`: bindings → signals → scope/markers → resumed update/effect.
- `lazy-tag-nested-shared`: ready dependencies and cross-channel identity.

Routing: serialization questions start in `solve-reasons.ts` →
`reasons.ts` → `write-guard.ts`; bundle retention in compiler
`signals.ts`, `runtime.ts`, program DOM output, and Rolldown output; wire format in
`html/writer.ts`/`serializer.ts`; adoption in `dom/resume.ts`/`walker.ts`;
update ordering in compiler/runtime `signals.ts` and `dom/queue.ts`.
