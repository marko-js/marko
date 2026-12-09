# Render `{"label":"a"}`

# Update
```html
<b>
  1 x a
</b>
```
## Change
```
INSERT: b
INSERT: b::text("1")
INSERT: b::text(" ")
INSERT: b::text("x")
INSERT: b::text(" ")
INSERT: b::text("a")
```

# Update `{"label":"b"}`
```html
<b>
  1 x b
</b>
```
## Change
```
UPDATE: b::text@4 "a" => "b"
```
