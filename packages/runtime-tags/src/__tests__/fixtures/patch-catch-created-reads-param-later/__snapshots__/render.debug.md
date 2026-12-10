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
  b c
</b>
```
## Change
```
UPDATE: b::text@2 "b" => "c"
```

# Update `{"msg":"d"}`
```html
<b>
  b d
</b>
```
## Change
```
UPDATE: b::text@2 "c" => "d"
```
