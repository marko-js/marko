# Render `{"label":"a","outer":{"value":1}}`
```html
<button>
  t
</button>
loading
```

# Update `{"label":"b","outer":{"value":1}}`

# Update `{"label":"c","outer":{"value":1}}`

# Update
```html
<button>
  t
</button>
<span>
  c
</span>
```
## Change
```
REMOVE: ::text("loading")
INSERT: span
INSERT: span::text("c")
UPDATE: span::text "a" => "c"
```

# Update assertText
