# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "effect" "a" "a!"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "b" "b!"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" "c!"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`

# Update assertEffectRuns
