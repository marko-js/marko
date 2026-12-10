# Render `{"$global":{"show":false,"brand":"p","serializedGlobals":["show","brand"]}}`

# Update `{"$global":{"show":true,"brand":"q","serializedGlobals":["show","brand"]}}`
```html
<em>
  q1
</em>
```
## Change
```
INSERT: em
```

# Update assertText

# Update `{"$global":{"show":true,"brand":"r","serializedGlobals":["show","brand"]}}`
```html
<em>
  r1
</em>
```
## Change
```
UPDATE: em::text "q1" => "r1"
```

# Update assertText
