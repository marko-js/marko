# Render `{"title":"a"}`
```html
<main
  class="a"
>
  <b>
    1a
  </b>
</main>
```

# Update
```js
globalThis.__PATCH_LOOP_ITEMS__ = [1, 2];
```

# Update `{"title":"b"}`
```html
<main
  class="b"
>
  <b>
    1b
  </b>
</main>
```
## Change
```
UPDATE: .b[class] "a" => "b"
UPDATE: .b > b::text@1 "a" => "b"
```

## Patch rejected (navigate)
