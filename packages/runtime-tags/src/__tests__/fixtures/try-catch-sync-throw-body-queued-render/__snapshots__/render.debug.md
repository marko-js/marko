# Render
```html
<button>
  show
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  show
</button>
<p>
  nope
</p>
```
## Change
```
INSERT: span, ::text(" ")
REMOVE: ::text(" ")
REMOVE: span
INSERT: p
```

# Update caughtBeforeBodyRendered
