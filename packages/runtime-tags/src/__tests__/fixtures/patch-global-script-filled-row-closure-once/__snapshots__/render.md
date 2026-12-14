# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  add
</button>
```
## Console
```
LOG "effect" 0 "a" "1"
LOG "effect" 1 "a" "1"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" 0 "b" "2"
LOG "effect" 1 "b" "2"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" 0 "c" "2"
LOG "effect" 1 "c" "2"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" 0 "c" "3"
LOG "effect" 1 "c" "3"
```

# Update assertEffectRuns
