# Render `{"promise":{"value":{}}}`
```html
<button>
  toggle
</button>
```

# Update `{"promise":{"value":"b"}}`

## Patch rejected (navigate)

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
INSERT: em
INSERT: em::text("caught")
```
