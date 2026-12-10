# Render `{"label":"a"}`
```html
<b>
  static
</b>
```

# Update
```html
<b>
  static
</b>
<b>
  a
</b>
```
## Change
```
INSERT: b:nth-of-type(2)
INSERT: b:nth-of-type(2)::text("a")
```

# Update `{"label":"b"}`

# Update
```html
<b>
  static
</b>
<b>
  b
</b>
```
## Change
```
UPDATE: b:nth-of-type(2)::text "a" => "b"
```

# Update Release
