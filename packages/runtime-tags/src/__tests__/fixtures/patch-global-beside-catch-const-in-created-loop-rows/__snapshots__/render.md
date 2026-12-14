# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<p>
  ok
</p>
```

# Update `{"late":true,"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  pkm
</em>
<em>
  pkm
</em>
```
## Change
```
REMOVE: p
INSERT: em:nth-of-type(1), em:nth-of-type(2)
```

# Update `{"late":true,"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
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

# Update assertText

# Update `{"late":true,"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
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

# Update assertText
