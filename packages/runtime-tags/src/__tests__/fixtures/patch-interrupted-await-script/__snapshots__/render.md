# Render `{"label":"a","pending":"done"}`
```html
<output>
  a
</output>
<p>
  a
</p>
```
## Console
```
LOG "outside" "a"
```

# Update `{"label":"b","pending":{"value":"done"}}`
```html
<output>
  b
</output>
<p>
  b
</p>
```
## Change
```
INSERT: ::text("waiting")
REMOVE: ::text("waiting")
REMOVE: p
REMOVE: output::text("a")
INSERT: output::text("b")
INSERT: p
```
## Console
```
LOG "outside" "b"
```

# Update `{"label":"c","pending":{"value":"done"}}`
```html
<output>
  b
</output>
waiting
```
## Change
```
REMOVE: p
INSERT: ::text("waiting")
```
## Console
```
LOG "outside" "c"
```

# Update supersede

# Update `{"label":"c","pending":{"value":"done"}}`

# Update `{"label":"c","pending":{"value":"done"}}`
```html
<output>
  c
</output>
<p>
  c
</p>
```
## Change
```
REMOVE: ::text("waiting")
REMOVE: output::text("b")
INSERT: output::text("c")
INSERT: p
```

# Update `{"label":"d","pending":{"value":"done"}}`
```html
<output>
  c
</output>
waiting
```
## Change
```
REMOVE: p
INSERT: ::text("waiting")
```
## Console
```
LOG "outside" "d"
```

# Update abandon

# Update `{"label":"d","pending":{"value":"done"}}`

# Update `{"label":"d","pending":"done"}`
```html
<output>
  d
</output>
<p>
  d
</p>
```
## Change
```
REMOVE: ::text("waiting")
REMOVE: output::text("c")
INSERT: output::text("d")
INSERT: p
```

# Update `{"label":"d","pending":"done"}`
