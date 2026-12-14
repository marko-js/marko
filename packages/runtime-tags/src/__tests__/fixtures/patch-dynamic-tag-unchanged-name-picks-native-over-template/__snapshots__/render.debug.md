# Render `{"title":"a"}`
```html
<main
  class="a"
>
  <div>
    a
  </div>
</main>
```

# Update
```js
globalThis.__PATCH_TAG_NATIVE__ = true;
```

# Update `{"title":"b"}`
```html
<main
  class="b"
>
  <div>
    a
  </div>
</main>
```
## Change
```
UPDATE: .b[class] "a" => "b"
```
## Console
```
ERROR Error: A patch renders content under a node the page does not hold: a dynamic tag's name differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)
