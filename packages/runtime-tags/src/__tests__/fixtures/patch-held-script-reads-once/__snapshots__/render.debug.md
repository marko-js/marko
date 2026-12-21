# Render `{"label":"a","show":false,"pending":"done"}`
```html
<p>
  a
</p>
```

# Update `{"label":"b","show":true,"pending":{"value":"done"}}`
```html
waiting
```
## Change
```
REMOVE: p
INSERT: ::text("waiting")
```

# Update supersede

# Update `{"label":"b","show":true,"pending":{"value":"done"}}`

# Update `{"label":"c","show":true,"pending":{"value":"done"}}`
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
LOG "c"
```

# Update `{"label":"c","show":true,"pending":"done"}`

# Update `{"label":"d","show":true,"pending":"done"}`
```html
<p>
  d
</p>
```
## Change
```
UPDATE: p::text "c" => "d"
```
## Console
```
LOG "d"
```
