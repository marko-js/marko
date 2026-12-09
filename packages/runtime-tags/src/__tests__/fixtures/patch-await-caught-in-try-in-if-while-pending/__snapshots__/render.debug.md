# Render `{"promise":{"value":{}}}`
```html
<button>
  toggle
</button>
<b>
  loading
</b>
```

# Update `{"promise":{"value":"b"}}`

# Update `{"promise":{"value":"c"}}`

# Update
```html
<button>
  toggle
</button>
<em>
  caught
</em>
```
## Change
```
REMOVE: b
INSERT: em
INSERT: em::text("caught")
```

# Update `{"promise":{"value":"d"}}`
