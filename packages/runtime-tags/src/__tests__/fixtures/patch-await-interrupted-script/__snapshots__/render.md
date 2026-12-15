# Render `{"label":"a","pending":"done"}`
## Console
```
LOG "inside" "a"
LOG "outside" "a"
```

# Update `{"label":"b","pending":{"value":"done"}}`
```html
waiting
```
## Change
```
INSERT: ::text("waiting")
```
## Console
```
LOG "outside" "b"
```

# Update supersede

# Update `{"label":"b","pending":{"value":"done"}}`

# Update `{"label":"b","pending":{"value":"done"}}`
## Change
```
REMOVE: ::text("waiting")
```
## Console
```
LOG "inside" "b"
```

# Update `{"label":"b","pending":"done"}`

# Update `{"label":"c","pending":"done"}`
## Console
```
LOG "inside" "c"
LOG "outside" "c"
```
