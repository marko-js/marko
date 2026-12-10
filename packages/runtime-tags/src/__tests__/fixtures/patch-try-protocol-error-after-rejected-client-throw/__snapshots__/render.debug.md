# Render `{"show":false,"title":"a"}`

# Update `{"show":true,"title":"b"}`
## Console
```
ERROR Error: outside
```

## Patch rejected (navigate)

# Update
```js
globalThis.__PATCH_TRY_LATER_SHOWN__ = true;
```

# Update `{"show":false,"title":"c"}`
## Console
```
ERROR Error: A patch changes a branch the page holds no marker for: the `<if>`'s condition differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)
