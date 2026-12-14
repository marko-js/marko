# Render `{"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  pkm
</em>
```

# Update `{"$global":{"brand":"q","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qkm
</em>
```
## Change
```
UPDATE: em::text "pkm" => "qkm"
```

# Update `{"$global":{"brand":"q","unit":"mi","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qmi
</em>
```
## Change
```
UPDATE: em::text "qkm" => "qmi"
```

# Update `{"$global":{"brand":"r","unit":"ft","serializedGlobals":["brand","unit"]}}`
```html
<em>
  rft
</em>
```
## Change
```
UPDATE: em::text "qmi" => "rft"
```
