# Render `{"boom":false}`
```html
<main>
  <em>
    ok
  </em>
</main>
```

# Update `{"boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > b
```

# Update `{"boom":false}`
## Console
```
ERROR Error: The page needs the document to restore a caught `<try>` body.
```

## Patch rejected (navigate)
