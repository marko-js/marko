# Render `{"outer":{"value":"a"},"inner":{"value":"b"}}`
```html
<button>
  toggle
</button>
```

# Update
```html
<button>
  toggle
</button>
<b>
  a
</b>
```
## Change
```
INSERT: b
INSERT: b::text("a")
```

# Update `{"outer":{"value":"c"},"inner":{"value":"d"}}`
## Console
```
ERROR TypeError: Cannot read properties of undefined (reading '_')
```

## Patch rejected (navigate)

# Update
```html
<button>
  toggle
</button>
<b>
  a
</b>
<em>
  b
</em>
```
## Change
```
INSERT: em
INSERT: em::text("b")
```
