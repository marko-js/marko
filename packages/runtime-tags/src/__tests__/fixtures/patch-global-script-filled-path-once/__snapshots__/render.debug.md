# Render `{"label":"1","$global":{"user":{"name":"a"},"serializedGlobals":["user"]}}`
```html
<button>
  t
</button>
```
## Console
```
LOG "effect" "a" "1"
```

# Update `{"label":"2","$global":{"user":{"name":"b"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "b" "2"
```

# Update `{"label":"2","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "c" "2"
```

# Update `{"label":"3","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
## Console
```
LOG "effect" "c" "3"
```

# Update assertEffectRuns
