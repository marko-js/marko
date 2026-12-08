# Render `{"p":{"value":"a"}}`
```html
<button>
  toggle
</button>
<b>
  body
</b>
```

# Update
```html
<button>
  toggle
</button>
<span>
  a
</span>
<b>
  body
</b>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "a"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  a
</span>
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

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  a
</span>
<b>
  body
</b>
```
## Change
```
REMOVE: div
INSERT: b
```
