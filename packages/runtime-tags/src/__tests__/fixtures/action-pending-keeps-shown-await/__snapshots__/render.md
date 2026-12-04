# Render
```html
<p>
  idle
</p>
<button>
  load
</button>
<b>
  first
</b>
```

# Update
```js
document.querySelector("button").click();
// The flush's frame, then the frame a placeholder would show in.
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
<b>
  first
</b>
```
## Change
```
UPDATE: p::text "idle" => "pending"
```

# Update
```js
(document.defaultView).settle("second");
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
  second
</b>
```
## Change
```
UPDATE: p::text "pending" => "idle"
UPDATE: b::text "first" => "second"
```
