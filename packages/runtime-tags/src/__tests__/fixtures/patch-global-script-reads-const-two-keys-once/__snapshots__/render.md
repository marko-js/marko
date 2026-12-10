# Render `{"label":"1","$global":{"brand":"a","unit":"akm","serializedGlobals":["brand","unit"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "effect" "a" "akm!"
```

# Update `{"label":"2","$global":{"brand":"b","unit":"bkm","serializedGlobals":["brand","unit"]}}`
## Console
```
LOG "effect" "b" "bkm!"
```

# Update `{"label":"2","$global":{"brand":"c","unit":"ckm","serializedGlobals":["brand","unit"]}}`
## Console
```
LOG "effect" "c" "ckm!"
```

# Update `{"label":"3","$global":{"brand":"c","unit":"ckm","serializedGlobals":["brand","unit"]}}`

# Update assertEffectRuns
