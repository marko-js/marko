# Render `{"msg":"a"}`
```html
<p>
  a
</p>
```

# Update `{"fail":true,"msg":"b"}`
```html
<b>
  x b
</b>
```
## Change
```
REMOVE: p
INSERT: b
UPDATE: b::text@0 "" => "x"
UPDATE: b::text@2 "" => "b"
```
