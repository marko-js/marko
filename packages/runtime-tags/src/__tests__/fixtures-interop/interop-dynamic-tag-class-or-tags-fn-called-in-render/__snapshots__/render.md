# Render `{"useClass":true}`
```html
<span>
  class
</span>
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
<span>
  class
</span>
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
