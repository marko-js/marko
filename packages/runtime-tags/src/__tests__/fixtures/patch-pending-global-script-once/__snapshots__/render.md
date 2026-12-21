# Render `{"label":"a","pending":"done","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<p>
  a
</p>
```
## Console
```
LOG "a" "a"
```

# Update `{"label":"a","pending":{"value":"done"},"$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
waiting
```
## Change
```
REMOVE: p
INSERT: ::text("waiting")
```

# Update supersede

# Update `{"label":"a","pending":{"value":"done"},"$global":{"brand":"b","serializedGlobals":["brand"]}}`

# Update `{"label":"c","pending":{"value":"done"},"$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
<p>
  c
</p>
```
## Change
```
REMOVE: ::text("waiting")
INSERT: p
```
## Console
```
LOG "b" "c"
```
