# Render `{"promise":{}}`
```html
<main>
  <em>
    hi
  </em>
  <button>
    0
  </button>
</main>
```

# Update `{"promise":{"value":{}}}`
```html
<main>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > em
```

# Update `{"promise":{"value":"back"}}`
## Console
```
ERROR Error: The page needs the document to restore a caught `<try>` body.
```

## Patch rejected (navigate)
