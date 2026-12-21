# Render `{"title":"a"}`
```html
<main
  class="a"
>
  a
</main>
```

# Update
```js
globalThis.__PATCH_TAG_NAME__ = "b";
```

# Update `{"title":"b"}`
```html
<main
  class="b"
>
  a
</main>
```
## Change
```
UPDATE: .b[class] "a" => "b"
```

## Patch rejected (navigate)
