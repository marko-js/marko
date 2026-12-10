# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  add
</button>
```
## Console
```
LOG "effect" "a" "10"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "b" "20"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "20"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "30"
```

# Update assertEffectRuns
