# Render `{"show":false,"pending":"done","$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<b>
  light
</b>
```
## Console
```
LOG "light"
```

# Update `{"show":true,"pending":"done","$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<button>
  read
</button>
<b>
  light
</b>
```
## Change
```
INSERT: button
```

# Update `{"show":true,"pending":{"value":"done"},"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  read
</button>
waiting
```
## Change
```
REMOVE: b
INSERT: ::text("waiting")
```

# Update supersede

# Update `{"show":true,"pending":{"value":"done"},"$global":{"theme":"dark","serializedGlobals":["theme"]}}`

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "dark"
```

# Update `{"show":true,"pending":{"value":"done"},"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  read
</button>
<b>
  dark
</b>
```
## Change
```
REMOVE: ::text("waiting")
INSERT: b
```
## Console
```
LOG "dark"
```

# Update checkTheme
