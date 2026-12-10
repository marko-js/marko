# Render `{"label":"a","outer":{"value":1}}`
```html
<button>
  t
</button>
```

# Update `{"label":"b","outer":{"value":1}}`

# Update
```html
<button>
  t
</button>
<span>
  b
</span>
```
## Change
```
INSERT: span
INSERT: span::text("b")
UPDATE: span::text "a" => "b"
```

# Update assertText
