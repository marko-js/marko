# Render `{"label":"a"}`

# Update
```html
<b>
  x a
</b>
```
## Change
```
INSERT: b
INSERT: b::text("x")
INSERT: b::text(" ")
INSERT: b::text("a")
```

# Update `{"label":"b"}`
```html
<b>
  x b
</b>
```
## Change
```
UPDATE: b::text@2 "a" => "b"
```
