# Render `{"promise":{"value":1},"$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  add
</button>
```

# Update
## Console
```
LOG "effect" "a" 0
```

# Update `{"promise":{"value":2},"$global":{"brand":"b","serializedGlobals":["brand"]}}`

# Update
```js
document.querySelector("button").click();
```

# Update `{"promise":{"value":2},"$global":{"brand":"b","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "b" 1
```

# Update `{"promise":{"value":3},"$global":{"brand":"c","serializedGlobals":["brand"]}}`

# Update
```js
document.querySelector("button").click();
```

# Update `{"promise":{"value":3},"$global":{"brand":"c","serializedGlobals":["brand"]}}`
## Console
```
LOG "effect" "c" 2
```

# Update assertEffectRuns
