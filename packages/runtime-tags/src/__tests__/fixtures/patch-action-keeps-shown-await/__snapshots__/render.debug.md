# Render
```html
<p>
  idle
</p>
<button>
  load
</button>
<button>
  type
</button>
<b>
  first
</b>
<s>
  first
</s>
<div>
  <em>
    first
  </em>
</div>
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
// The flush's frame, then the frame a placeholder would show in.
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  loading
</p>
<button>
  load
</button>
<button>
  type
</button>
<b>
  first
</b>
<s>
  first
</s>
<div>
  <em>
    first
  </em>
</div>
```
## Change
```
UPDATE: p::text "idle" => "loading"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
// The flush's frame, then the frame a placeholder would show in.
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  typed
</p>
<button>
  load
</button>
<button>
  type
</button>
<i>
  placeholder
</i>
<div>
  <em>
    first
  </em>
</div>
```
## Change
```
REMOVE: b
REMOVE: s
UPDATE: p::text "loading" => "typed"
INSERT: i
```

# Update
```js
(document.defaultView)[name](value);
await new Promise(setImmediate);
```
```html
<p>
  typed
</p>
<button>
  load
</button>
<button>
  type
</button>
<b>
  first
</b>
<s>
  other
</s>
<div>
  <em>
    first
  </em>
</div>
```
## Change
```
REMOVE: i
INSERT: b, s
```

# Update
```js
(document.defaultView)[name](value);
await new Promise(setImmediate);
```
```html
<p>
  typed
</p>
<button>
  load
</button>
<button>
  type
</button>
<b>
  second
</b>
<s>
  other
</s>
<div>
  <em>
    second
  </em>
</div>
```
## Change
```
UPDATE: b::text "first" => "second"
UPDATE: div > em::text "first" => "second"
```
