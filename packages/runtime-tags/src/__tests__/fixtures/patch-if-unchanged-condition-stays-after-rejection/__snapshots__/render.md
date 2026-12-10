# Render `{"title":"a"}`
```html
<main>
  <i>
    a
  </i>
</main>
```

# Update
```js
globalThis.__PATCH_BRANCH_STAYS__ = true;
```

# Update `{"title":"b"}`

## Patch rejected (navigate)

# Update `{"title":"c"}`

## Patch rejected (navigate)

# Update keepsItsBranch
