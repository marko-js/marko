# Render `{"early":true,"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  pkm
</em>
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"q","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qkm
</em>
```
## Change
```
UPDATE: em::text "pkm" => "qkm"
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"q","unit":"mi","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qmi
</em>
```
## Change
```
UPDATE: em::text "qkm" => "qmi"
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"r","unit":"ft","serializedGlobals":["brand","unit"]}}`
```html
<em>
  rft
</em>
```
## Change
```
UPDATE: em::text "qmi" => "rft"
```

# Update assertText
