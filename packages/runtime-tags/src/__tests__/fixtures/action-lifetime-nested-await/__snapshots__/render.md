# Render
```html
<p>
  idle
</p>
<button>
  load
</button>
```

# Update
```js
document.querySelector("button").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  pending
</p>
<button>
  load
</button>
```
## Change
```
UPDATE: p::text "idle" => "pending"
```

# Update
```js
(document.defaultView)[name]("inner");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<p>
  pending
</p>
<button>
  load
</button>
<b>
  outer
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "outer"
```

# Update
```js
(document.defaultView)[name]("inner");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<p>
  idle
</p>
<button>
  load
</button>
<b>
  outer
</b>
<em>
  inner
</em>
```
## Change
```
UPDATE: p::text "pending" => "idle"
INSERT: em
UPDATE: em::text " " => "inner"
```
