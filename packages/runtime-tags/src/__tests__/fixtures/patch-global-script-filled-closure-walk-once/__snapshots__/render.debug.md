# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "effect" "a" "1"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "b" "2"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "2"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "3"
```

# Update assertEffectRuns
