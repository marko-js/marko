# Render `{"label":"a","promise":{"value":"a"}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:a
</p>
```
## Change
```
INSERT: p
INSERT: p::text("a")
INSERT: p::text(":")
INSERT: p::text("a")
```

# Update `{"label":"b","promise":{}}`

## Patch rejected (navigate)
