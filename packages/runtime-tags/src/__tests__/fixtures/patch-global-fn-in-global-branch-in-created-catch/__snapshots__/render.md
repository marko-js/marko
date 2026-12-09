# Render `{"early":false,"$global":{"brand":"p","unit":"km","show":true,"list":[0],"serializedGlobals":["brand","unit","show","list"]}}`
```html
<p>
  ok
</p>
```

# Update `{"early":true,"$global":{"brand":"q","unit":"km","show":true,"list":[0],"serializedGlobals":["brand","unit","show","list"]}}`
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

# Update `{"early":true,"$global":{"brand":"r","unit":"km","show":true,"list":[0],"serializedGlobals":["brand","unit","show","list"]}}`
```html
<em>
  rkm
</em>
```
## Change
```
UPDATE: em::text "qkm" => "rkm"
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"r","unit":"mi","show":false,"list":[],"serializedGlobals":["brand","unit","show","list"]}}`
## Change
```
REMOVE: em
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"s","unit":"mi","show":true,"list":[],"serializedGlobals":["brand","unit","show","list"]}}`
```html
<em>
  smi
</em>
```
## Change
```
INSERT: em
UPDATE: em::text " " => "smi"
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"s","unit":"ft","show":true,"list":[],"serializedGlobals":["brand","unit","show","list"]}}`
```html
<em>
  sft
</em>
```
## Change
```
UPDATE: em::text "smi" => "sft"
```

# Update assertText
