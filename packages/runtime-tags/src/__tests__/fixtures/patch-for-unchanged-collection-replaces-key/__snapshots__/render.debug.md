# Render `{"title":"a"}`
```html
<main
  class="a"
>
  <b>
    1a
  </b>
  <b>
    2a
  </b>
</main>
```

# Update
```js
globalThis.__PATCH_LOOP_KEYS__ = [1, 3];
```

# Update `{"title":"b"}`
```html
<main
  class="b"
>
  <b>
    1a
  </b>
  <b>
    2a
  </b>
</main>
```
## Change
```
UPDATE: .b[class] "a" => "b"
```
## Console
```
ERROR Error: A patch adds a row the page has no shell for: the `<for>`'s collection differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)
