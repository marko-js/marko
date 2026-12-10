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

## Patch rejected (navigate)
