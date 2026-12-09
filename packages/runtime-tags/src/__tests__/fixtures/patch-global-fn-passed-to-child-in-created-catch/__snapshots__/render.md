# Render `{"early":false,"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<p>
  ok
</p>
```

# Update `{"early":true,"$global":{"brand":"q","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qkm
</em>
```
## Change
```
REMOVE: p
INSERT: em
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

# Update `{"early":true,"$global":{"brand":"r","unit":"mi","serializedGlobals":["brand","unit"]}}`
```html
<em>
  rmi
</em>
```
## Change
```
UPDATE: em::text "qmi" => "rmi"
```

# Update assertText

# Update `{"early":false,"$global":{"brand":"r","unit":"mi","serializedGlobals":["brand","unit"]}}`

# Update `{"early":true,"$global":{"brand":"s","unit":"ft","serializedGlobals":["brand","unit"]}}`
```html
<em>
  sft
</em>
```
## Change
```
UPDATE: em::text "rmi" => "sft"
```

# Update assertText
