# Render
```html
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
(document.defaultView).settle("second");
await new Promise(setImmediate);
```
```html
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
