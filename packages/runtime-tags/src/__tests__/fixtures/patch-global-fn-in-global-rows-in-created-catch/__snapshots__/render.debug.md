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

# Update `{"early":true,"$global":{"brand":"q","unit":"km","show":true,"list":[0,1],"serializedGlobals":["brand","unit","show","list"]}}`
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
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "qkm"
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"r","unit":"km","show":true,"list":[0,1],"serializedGlobals":["brand","unit","show","list"]}}`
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

# Update `{"early":true,"$global":{"brand":"s","unit":"km","show":true,"list":[],"serializedGlobals":["brand","unit","show","list"]}}`
## Change
```
REMOVE: em
REMOVE: em
```

# Update assertText
