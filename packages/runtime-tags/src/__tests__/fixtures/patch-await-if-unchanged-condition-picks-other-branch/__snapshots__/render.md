# Render `{"title":"a"}`
```html
<main
  class="a"
/>
```

# Update
```js
globalThis.__PATCH_AWAIT_BRANCH_SHOWN__ = true;
```

# Update `{"title":"b"}`
```html
<main
  class="b"
/>
```
## Change
```
UPDATE: .b[class] "a" => "b"
```

## Patch rejected (navigate)
