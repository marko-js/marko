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
REMOVE: em
INSERT: em:nth-of-type(1), em:nth-of-type(2)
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
REMOVE: em
REMOVE: em
INSERT: em:nth-of-type(1), em:nth-of-type(2)
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"s","unit":"km","show":true,"list":[],"serializedGlobals":["brand","unit","show","list"]}}`
## Change
```
REMOVE: em
REMOVE: em
```

# Update assertText
