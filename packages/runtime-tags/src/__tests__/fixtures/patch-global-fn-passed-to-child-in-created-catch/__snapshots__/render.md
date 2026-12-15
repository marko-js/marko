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
REMOVE: em
INSERT: em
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
REMOVE: em
INSERT: em
```

# Update assertText

# Update `{"early":false,"$global":{"brand":"r","unit":"mi","serializedGlobals":["brand","unit"]}}`
```html
<p>
  ok
</p>
```
## Change
```
REMOVE: em
INSERT: p
UPDATE: p::text " " => "ok"
```

# Update `{"early":true,"$global":{"brand":"s","unit":"ft","serializedGlobals":["brand","unit"]}}`
```html
<em>
  sft
</em>
```
## Change
```
REMOVE: p
INSERT: em
```

# Update assertText
