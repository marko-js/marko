# Render `{"promise":{"value":{}}}`
```html
<button>
  toggle
</button>
```

# Update `{"promise":{"value":"b"}}`
## Console
```
ERROR TypeError: Cannot read properties of undefined (reading 'ClosureScopes:input_promise/6')
```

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
