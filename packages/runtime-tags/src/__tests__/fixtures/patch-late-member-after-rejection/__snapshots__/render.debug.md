# Render `{"fail":false,"label":"a","outer":{"value":1}}`
```html
<button>
  t
</button>
```

# Update `{"fail":true,"label":"x","outer":{"value":1}}`
## Console
```
ERROR Error: client
```

## Patch rejected (navigate)

# Update `{"fail":false,"label":"b","outer":{"value":1}}`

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
