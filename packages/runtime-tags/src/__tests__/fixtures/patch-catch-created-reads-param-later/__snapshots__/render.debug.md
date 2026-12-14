# Render `{"msg":"a"}`
```html
<p>
  a
</p>
```

# Update `{"fail":true,"msg":"b"}`
```html
<b>
  b b
</b>
```
## Change
```
REMOVE: p
INSERT: b
```

# Update `{"fail":true,"msg":"c"}`
```html
<b>
  c c
</b>
```
## Change
```
REMOVE: b
INSERT: b
```

# Update `{"msg":"d"}`
```html
<p>
  d
</p>
```
## Change
```
REMOVE: b
INSERT: p
UPDATE: p::text " " => "d"
```
