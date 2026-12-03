# Render `{"promise":{},"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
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
<span>
  acme
</span>
<b>
  a
</b>
```
## Change
```
INSERT: span, b
UPDATE: b::text " " => "a"
```

# Update assertSpanText

# Update `{"promise":{},"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`

# Update assertSpanText
