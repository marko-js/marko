# Render `{"promise":{"value":1},"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```

# Update `{"promise":{"value":1},"$global":{"brand":"q","serializedGlobals":["brand"]}}`

# Update `{"promise":{"value":1},"$global":{"brand":"r","serializedGlobals":["brand"]}}`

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
LOG "effect" "r"
```

# Update assertText

# Update `{"promise":{"value":1},"$global":{"brand":"s","serializedGlobals":["brand"]}}`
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
LOG "effect" "s"
```

# Update assertText
