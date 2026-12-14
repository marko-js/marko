# Render `{"data":{"label":"ok"}}`
```html
<button>
  toggle
</button>
<p>
  2
</p>
```

# Update `{"data":{}}`
```html
<button>
  toggle
</button>
caught
```
## Change
```
REMOVE: p
INSERT: ::text("caught")
```

# Update `{"data":{},"n":1}`
