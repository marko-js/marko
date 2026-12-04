# Render
```html
<p>
  idle
</p>
<button>
  quiet
</button>
<button>
  load
</button>
<b>
  first
</b>
```

# Update
```js
[...document.querySelectorAll("button")]
  .find((button) => button.textContent === text) 
  .click();
// The flush's frame, then the frame a placeholder shows in.
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  idle
</p>
<button>
  quiet
</button>
<button>
  load
</button>
<i>
  placeholder
</i>
```
## Change
```
REMOVE: b
INSERT: i
```

# Update
```js
(document.defaultView).settle(value);
await new Promise(setImmediate);
```
```html
<p>
  idle
</p>
<button>
  quiet
</button>
<button>
  load
</button>
<b>
  second
</b>
```
## Change
```
REMOVE: i
INSERT: b
```

# Update
```js
[...document.querySelectorAll("button")]
  .find((button) => button.textContent === text) 
  .click();
// The flush's frame, then the frame a placeholder shows in.
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  loading
</p>
<button>
  quiet
</button>
<button>
  load
</button>
<b>
  second
</b>
<i>
  new placeholder
</i>
```
## Change
```
UPDATE: p::text "idle" => "loading"
INSERT: i
```

# Update
```js
(document.defaultView).settle(value);
await new Promise(setImmediate);
```
```html
<p>
  idle
</p>
<button>
  quiet
</button>
<button>
  load
</button>
<b>
  third
</b>
<u>
  third
</u>
```
## Change
```
REMOVE: i
UPDATE: p::text "loading" => "idle"
UPDATE: b::text "second" => "third"
INSERT: u
```
