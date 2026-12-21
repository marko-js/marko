# Marko 6 cheat sheet

Marko 6 is an HTML superset, not JSX or Marko 4/5. It renders on the server and streams HTML, sending JavaScript only for what changes in the browser: prefer plain HTML, forms and CSS, and add client state only where the page needs it. Each `.marko` file is a component named after its file. Most mistakes fail to compile with the fix in the message; this sheet covers what compiles and still goes wrong.

## Golden rules

1. Text is `${expr}`; `{expr}` renders its braces. A bare line at the template root is a tag (`p is a tag` becomes `<p is a tag></p>`): start text with `-- ` or wrap it in an element. Attribute values are plain JS: `<div title=user.name data-n=1 + 1>`.
2. State is `<let/count=0>`, changed by assignment in a handler (`count++`); no setState or hooks. Put it in the innermost element holding all its readers (per-item state inside the `<for>`), not at the top of the file. There is no context: share data through `input`, the URL or `$global`.
3. Derived values: `<const/total=price * qty>` recomputes; never derive state in an effect. `<let/draft=input.text>` takes the first value, then keeps its edits; a controllable one follows the parent (rule 6). Updates batch: after `x = 1` in a handler, `x` reads 1, but its `<const>`s and the DOM update after the handler.
4. Never mutate state: `items.push(x)` updates nothing. Reassign: `items = items.concat(x)`, `items = items.toSpliced(i, 1, next)`, `user = { ...user, name }`.
5. Events: `onClick() { … }` or `onClick=fn`, called with `(event, element)`. Events are delegated, so use `element`, not `event.currentTarget`.
6. Native inputs are uncontrolled (`value=` is only the default): bind them instead of writing back from `onInput`/`onChange`. `value:=text` means `value=text valueChange(v) { text = v }`, also on `<textarea>` and `<select>` (with `value=` on each `<option>`). Likewise `checked:=on`, `checkedValue:=picked` on each radio (an array for checkboxes) and `open:=shown` on `<details>`/`<dialog>`. Refine each change with `value:parseFloat:=n`. In a child, `<let/count:=input.count>` is controlled when the parent passes `countChange`, and local otherwise.
7. Use refs (`<div/el>`, then `el()`), not `document.querySelector`. Focus an element already on the page in the handler, and one the update adds from its own `<script>`.
8. Module-level code needs `static`: `static const LIMIT = 10` (a `<const>` runs per instance). A `client import` is `undefined` on the server: use it only in `<script>`, handlers or `<lifecycle>`.
9. `$!{html}`, `<html-script>` and `<html-style>` write content unescaped: never put user content in them. `$!{}` must be a balanced fragment.

## Canonical component

The form posts like plain HTML; client state only updates the total and reveals the billing address, which a hidden `<show>` keeps out of the submission.

```marko
export interface Input {
  subtotal: number;
  rates: { id: string; label: string; price: number }[];
}

static const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

<form method="post" action="/checkout">
  <let/rateId=input.rates[0].id>
  <fieldset>
    <legend>Shipping</legend>
    <for|r| of=input.rates by="id">
      <label><input type="radio" name="rate" value=r.id checkedValue:=rateId> ${r.label}</label>
    </for>
  </fieldset>

  <let/separate=false>
  <label><input type="checkbox" name="separate" checked:=separate> Separate billing address</label>
  <show=separate>
    <label>Billing address <input name="billing" required></label>
  </show>

  <const/rate=input.rates.find(r => r.id === rateId)!>
  <output>Total: ${usd.format(input.subtotal + rate.price)}</output>
  <button>Place order</button>
</form>
```

## Control flow

```marko
<if=(count > 10)> A </if>
<else if=other> B </else>
<else> C </else>

<for|item, index| of=list by="id"> ${item.name} </for>
<for|city| of=cities by=(city) => city> ${city} </for>    // primitives: by takes a function
<for|i| from=0 until=5> ${i} </for>                       // 0..4 (to= is inclusive, step= optional)
<for|key, value| in=obj> ${key}=${value} </for>
```

`<if>` destroys and rebuilds its content; `<show>` always renders it and only hides it, keeping its state.

## Async

```marko
import { getUser } from "../data.js";

<try>
  <await|user|=getUser()>
    <h2>${user.name}</h2>
  </await>
  <@placeholder>Loading...</@placeholder>
  <@catch|err|>${err.message}</@catch>
</try>
```

This streams: the placeholder flushes first. In the browser, a new promise (a `<const>` derived from state) shows the placeholder again. Start loads early and pass promises down; fetching in each component serializes requests. Under @marko/run, `return next({ user: getUser() })` in the handler (no `await`), then `<await|user|=$global.data.user>`.

## Components

`src/tags/product-card.marko` is auto-discovered as `<product-card>`; attributes arrive as `input`, typed by `export interface Input`. The child renders body content with `<${input.content}/>`, and `<${input.content}(x, y)/>` passes values the parent reads as tag parameters: `<my-tag|x, y|>`. `<return=value>` gives the parent a tag variable.

```marko
/* src/tags/toggle-section.marko */
export interface Input { title: string; content: Marko.Body }

<let/open=false>
<button onClick() { open = !open }>${input.title}</button>
<if=open><${input.content}/></if>
<return=open>

/* parent */
<toggle-section/shippingOpen title="Shipping">Ships in two days.</toggle-section>
<if=shippingOpen><p>Showing shipping details</p></if>
```

- Named sections are attribute tags: `<my-card><@header>Hi</@header></my-card>`, rendered with `<${input.header}/>` and typed `Marko.AttrTag<{ content: Marko.Body }>`.
- Repeated `<@tab>`s arrive as one iterable `input.tab`, not an array: loop with `<for|tab| of=input.tab>`, or spread `[...input.tab ?? []]` to index.
- `0` renders; `false`, `null`, `undefined`, `""` and `NaN` don't. `false`/`null` attributes are omitted, so `aria-*` wants strings: `aria-expanded=String(open)`.
- `class=` and `style=` take strings, objects or arrays: `class=["btn", { active }]`, `style={ "background-color": c }`. `<style/styles>` is a CSS module (`class=styles.done`); a plain `<style>` is global.
- `...input` spreads attributes; `content=` passes body content as an attribute.
- `<define/Panel|input|>` declares a local tag; `<${href ? "a" : "button"}>` is a dynamic one (a falsy name renders only the content).
- Lazy-load a tag's JS: `import Chart from "<price-chart>" with { load: "visible#chart" }` ([Lazy Loading](https://markojs.com/docs/reference/lazy-loading.md)).
- `<id/x>` mints an id for `<label for=x>`/`<input id=x>`; `<id/x=input.id>` reuses a caller's.
- Head tags render where written, so page meta belongs in the layout that owns `<head>` (under @marko/run, the route's `+meta.*`, read as `$global.meta`).
- Only `$global` keys listed in `serializedGlobals` reach the browser ([Template API](https://markojs.com/docs/reference/template.md)).
- With experimental `patches`, navigations update the existing page: what the server renders follows automatically, while `$global` read where the browser decides what shows (an already shown `@catch` or client-state branch, including `<const>` or child templates inside) needs `serializedGlobals`. Read per-request data from `input` or `$global` (server globals, module variables and template calls like `getFlags()` are taken as unchanged). Form navigations reset their form once its response part arrives (the first, or its enclosing `<await>`'s): uncontrolled fields show the new page's values and bound ones keep theirs.

## Client-side effects

`<script>` is a last resort. Derived values are `<const>`, responses to the user are handlers, synced inputs are `:=`, loaded data is `<await>`, and attributes and listeners go on the tag. That leaves syncing state outside the template (a canvas, a widget, `localStorage`) and acting on an element its `<if>`/`<for>` just added:

```marko
<let/name="Untitled">
<let/renaming=false>
<if=renaming>
  <input/field value:=name onChange() { renaming = false }>
  <script>field().select()</script>
</if>
<else><button onClick() { renaming = true }>${name}</button></else>
```

A `<script>` runs in the browser after mount and re-runs when state it reads changes (not refs), in no set order. Clean up with `$signal.onabort = () => clearInterval(id)`. A library with mount, update and destroy steps goes in `<lifecycle>`; what `onMount` returns is `this` in the others:

```marko
<lifecycle
  onMount() { return { chart: new Chart(canvas()) } }
  onUpdate() { this.chart.update(data) }
  onDestroy() { this.chart.destroy() }
/>
```

## TypeScript

`tsc` skips `.marko` files and exits 0: type check with `mtc` (`@marko/type-check`). Without an `export interface Input`, `input` is `{}`. Generic: `Input<T>`. Body content: `Marko.Body<[params]>`. Attribute tags: `Marko.AttrTag<T>`.
