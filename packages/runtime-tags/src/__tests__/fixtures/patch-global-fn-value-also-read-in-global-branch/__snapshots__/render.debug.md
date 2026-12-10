# Render `{"$global":{"brand":"p","unit":"km","show":false,"serializedGlobals":["brand","unit","show"]}}`
```html
<em>
  pkm
</em>
<i>
  p:km
</i>
```

# Update assertText

# Update `{"$global":{"brand":"q","unit":"km","show":true,"serializedGlobals":["brand","unit","show"]}}`
```html
<em>
  qkm
</em>
<i>
  q:km
</i>
<span>
  km
</span>
```
## Change
```
UPDATE: em::text "pkm" => "qkm"
UPDATE: i::text "p:km" => "q:km"
INSERT: span
```

# Update assertText

# Update `{"$global":{"brand":"q","unit":"mi","show":true,"serializedGlobals":["brand","unit","show"]}}`
```html
<em>
  qmi
</em>
<i>
  q:mi
</i>
<span>
  mi
</span>
```
## Change
```
UPDATE: em::text "qkm" => "qmi"
UPDATE: i::text "q:km" => "q:mi"
UPDATE: span::text "km" => "mi"
```

# Update assertText

# Update `{"$global":{"brand":"r","unit":"mi","show":false,"serializedGlobals":["brand","unit","show"]}}`
```html
<em>
  rmi
</em>
<i>
  r:mi
</i>
```
## Change
```
REMOVE: span
UPDATE: em::text "qmi" => "rmi"
UPDATE: i::text "q:mi" => "r:mi"
```

# Update assertText
