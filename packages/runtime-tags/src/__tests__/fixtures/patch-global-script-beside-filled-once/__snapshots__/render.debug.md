# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "filled" "a" "1"
LOG "plain" "a" "a!"
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "filled" "b" "2"
LOG "plain" "b" "b!"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "filled" "c" "2"
LOG "plain" "c" "c!"
```

# Update `{"label":"3","$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "filled" "c" "3"
```

# Update assertEffectRuns
