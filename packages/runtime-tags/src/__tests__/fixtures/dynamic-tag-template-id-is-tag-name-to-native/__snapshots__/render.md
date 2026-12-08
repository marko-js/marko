# Render
```html
<button>
  toggle
</button>
<div>
  body
</div>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  body
</b>
```
## Change
```
REMOVE: div
INSERT: b
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  body
</div>
```
## Change
```
REMOVE: b
INSERT: div
INSERT: div::text("body")
```
