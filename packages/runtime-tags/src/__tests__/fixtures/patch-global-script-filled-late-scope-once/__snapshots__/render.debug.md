# Render `{"label":"1","promise":{"value":1},"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```

# Update `{"label":"2","promise":{"value":1},"$global":{"brand":"q","serializedGlobals":["brand"]}}`

# Update `{"label":"3","promise":{"value":1},"$global":{"brand":"r","serializedGlobals":["brand"]}}`

# Update
```html
<button>
  t
</button>
<em>
  rkm
</em>
```
## Change
```
INSERT: em
INSERT: em::text("rkm")
UPDATE: em::text "pkm" => "rkm"
```
## Console
```
LOG "effect" "r" "3"
```

# Update assertEffectRuns

# Update `{"label":"4","promise":{"value":1},"$global":{"brand":"s","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  skm
</em>
```
## Change
```
UPDATE: em::text "rkm" => "skm"
```
## Console
```
LOG "effect" "s" "4"
```

# Update assertEffectRuns
