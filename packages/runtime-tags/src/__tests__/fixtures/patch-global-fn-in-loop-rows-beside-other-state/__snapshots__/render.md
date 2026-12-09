# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<em>
  pkm
</em>
<em>
  pkm
</em>
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<em>
  qkm
</em>
<em>
  qkm
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "pkm" => "qkm"
UPDATE: em:nth-of-type(2)::text "pkm" => "qkm"
```

# Update assertTexts

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<em>
  rkm
</em>
<em>
  rkm
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "qkm" => "rkm"
UPDATE: em:nth-of-type(2)::text "qkm" => "rkm"
```

# Update assertTexts
