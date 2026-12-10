# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  10!a
</p>
```
## Console
```
LOG "effect" "10!" "a"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  20!b
</p>
```
## Change
```
UPDATE: p::text "10!a" => "20!b"
```
## Console
```
LOG "effect" "20!" "b"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  20!c
</p>
```
## Change
```
UPDATE: p::text "20!b" => "20!c"
```
## Console
```
LOG "effect" "20!" "c"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  30!c
</p>
```
## Change
```
UPDATE: p::text "20!c" => "30!c"
```
## Console
```
LOG "effect" "30!" "c"
```

# Update assertEffectRuns
