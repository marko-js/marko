# Render `{"show":false,"fail":true,"label":"a"}`

# Update `{"show":true,"fail":true,"label":"b"}`
```html
<b>
  body
</b>
```
## Change
```
INSERT: span
REMOVE: span
INSERT: b
```

# Update `{"show":true,"fail":false,"label":"c"}`
```html
<span>
  c
</span>
```
## Change
```
REMOVE: b
INSERT: span
UPDATE: span::text " " => "c"
```

# Update `{"show":true,"fail":true,"label":"c2"}`
```html
<b>
  body
</b>
```
## Change
```
REMOVE: span
INSERT: b
```

# Update `{"show":false,"fail":false,"label":"d"}`
## Change
```
REMOVE: b
```

# Update `{"show":true,"fail":false,"label":"e"}`
```html
<span>
  e
</span>
```
## Change
```
INSERT: span
```
