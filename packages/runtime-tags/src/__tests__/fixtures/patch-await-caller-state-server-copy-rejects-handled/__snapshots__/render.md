# Render `{"label":"a","promise":{"value":"a"}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update listen

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```
## Change
```
INSERT: p
INSERT: p::text("a")
```

# Update `{"label":"b","promise":{"value":{}}}`

## Patch rejected (navigate)

# Update noneUnhandled
