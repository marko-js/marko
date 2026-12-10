# Render `{"label":"1","$global":{"user":{"name":"a"},"serializedGlobals":["user"]}}`
```html
<button>
  add
</button>
```
## Console
```
LOG "effect" "a" "10"
```

# Update `{"label":"2","$global":{"user":{"name":"b"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "b" "20"
```

# Update `{"label":"2","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "c" "20"
```

# Update `{"label":"3","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "c" "30"
```

# Update assertEffectRuns
