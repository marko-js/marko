# Render
```html
<p>
  idle idle
</p>
<button>
  save
</button>
<b>
  first
</b>
```

# Update
```js
document.querySelector("button").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  saving pending
</p>
<button>
  save
</button>
<b>
  first
</b>
```
## Change
```
UPDATE: p::text@0 "idle" => "saving"
UPDATE: p::text@7 "idle" => "pending"
```

# Update
```js
(document.defaultView)[name]("second");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<p>
  saved pending
</p>
<button>
  save
</button>
<b>
  first
</b>
```
## Change
```
UPDATE: p::text@0 "saving" => "saved"
```

# Update
```js
(document.defaultView)[name]("second");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<p>
  idle idle
</p>
<button>
  save
</button>
<b>
  second
</b>
```
## Change
```
UPDATE: p::text@0 "saved" => "idle"
UPDATE: p::text@5 "pending" => "idle"
UPDATE: b::text "first" => "second"
```
