# Render `{"label":"1","promise":{"value":1},"$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```

# Update
```html
<button>
  t
</button>
<em>
  akm
</em>
```
## Change
```
INSERT: em
INSERT: em::text("akm")
```
## Console
```
LOG "effect" "a" "1"
```

# Update `{"label":"2","promise":{"value":1},"$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  bkm
</em>
```
## Change
```
UPDATE: em::text "akm" => "bkm"
```
## Console
```
LOG "effect" "b" "2"
```

# Update `{"label":"2","promise":{"value":1},"$global":{"brand":"c","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  ckm
</em>
```
## Change
```
UPDATE: em::text "bkm" => "ckm"
```
## Console
```
LOG "effect" "c" "2"
```

# Update `{"label":"3","promise":{"value":1},"$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "3"
```

# Update assertEffectRuns
