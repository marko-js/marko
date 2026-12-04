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
  loading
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
UPDATE: p::text "idle" => "loading"
```

# Update
```js
(document.defaultView).fail(new Error("refused"));
await new Promise(setImmediate);
```
```html
<p>
  idle
</p>
<button>
  load
</button>
<s>
  refused
</s>
```
## Change
```
REMOVE: b
UPDATE: p::text "loading" => "idle"
INSERT: s
UPDATE: s::text " " => "refused"
```
