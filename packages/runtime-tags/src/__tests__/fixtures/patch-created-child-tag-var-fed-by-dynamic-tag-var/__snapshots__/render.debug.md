# Render `{"show":false,"which":true,"a":"a"}`

# Update `{"show":true,"which":true,"a":"b"}`
```html
<i>
  one
</i>
<span>
  b!
</span>
```
## Change
```
INSERT: i, span
```

# Update `{"show":true,"which":false,"a":"c"}`
```html
<b>
  two
</b>
<span>
  c?
</span>
```
## Change
```
REMOVE: i
INSERT: b
UPDATE: span::text "b!" => "c?"
```

# Update `{"show":false,"which":false,"a":"d"}`
## Change
```
REMOVE: b
REMOVE: span
```

# Update `{"show":true,"which":false,"a":"e"}`
```html
<b>
  two
</b>
<span>
  e?
</span>
```
## Change
```
INSERT: b, span
```
