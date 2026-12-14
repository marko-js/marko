# Render `{"label":"a"}`

# Update
```html
<span>
  1 a
</span>
```
## Change
```
INSERT: span
INSERT: span::text("1 ")
INSERT: span::text("a")
```

# Update `{"label":"b"}`
```html
<span>
  1 b
</span>
```
## Change
```
UPDATE: span::text@2 "a" => "b"
```
