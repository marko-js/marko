# Render `{"more":false,"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  p
</em>
```

# Update `{"more":false,"$global":{"brand":"q","serializedGlobals":["brand"]}}`

# Update refuseFlushScript

# Update `{"more":true,"$global":{"brand":"q","serializedGlobals":["brand"]}}`

# Update
```html
<button>
  t
</button>
<em>
  q
</em>
```
## Change
```
UPDATE: em::text "p" => "q"
```

## Patch rejected (navigate)

# Update showsThePatchedValue

# Update allowFlushScripts

# Update `{"more":false,"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  r
</em>
```
## Change
```
UPDATE: em::text "q" => "r"
```

# Update showsTheNextValue
