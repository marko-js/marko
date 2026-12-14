# Render `{"label":"1","$global":{"brand":"a","unit":"akm","serializedGlobals":["brand","unit"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "effect" "a" "akm" "1"
```

# Update `{"label":"2","$global":{"brand":"b","unit":"bkm","serializedGlobals":["brand","unit"]}}`
## Console
```
LOG "effect" "b" "bkm" "2"
```

# Update `{"label":"2","$global":{"brand":"c","unit":"ckm","serializedGlobals":["brand","unit"]}}`
## Console
```
LOG "effect" "c" "ckm" "2"
```

# Update `{"label":"3","$global":{"brand":"c","unit":"ckm","serializedGlobals":["brand","unit"]}}`
## Console
```
LOG "effect" "c" "ckm" "3"
```

# Update assertEffectRuns
