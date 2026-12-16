# Render
```html
<p>
  idle
</p>
<button>
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<b>
  first
</b>
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<b>
  first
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<b>
  second
</b>
<u>
  second
</u>
```
## Change
```
REMOVE: i
UPDATE: p::text "loading" => "idle"
UPDATE: b::text "first" => "second"
INSERT: u
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<i>
  placeholder
</i>
<i>
  new placeholder
</i>
```
## Change
```
REMOVE: b
REMOVE: u
INSERT: i:nth-of-type(1)
INSERT: i:nth-of-type(2)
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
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
REMOVE: i
INSERT: b
INSERT: u
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<i>
  placeholder
</i>
<i>
  new placeholder
</i>
```
## Change
```
REMOVE: b
REMOVE: u
INSERT: i:nth-of-type(1)
INSERT: i:nth-of-type(2)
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
  load
</button>
<button>
  quiet
</button>
<button>
  passed
</button>
<b>
  fourth
</b>
<u>
  fourth
</u>
```
## Change
```
REMOVE: i
REMOVE: i
INSERT: b
INSERT: u
```
