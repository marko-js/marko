# Render `{"keep":true}`
```html
<div />
<button>
  keep
</button>
```

# Update
```js
d.querySelector("button").click();
```
```html
<div>
  kept
</div>
<button>
  keep
</button>
```
## Change
```
INSERT: div::text("kept")
```

# Update assertKept
