# Render `{"promise":{},"label":"a"}`
```html
<p>
  a:a
</p>
<b>
  a
</b>
```

# Update `{"promise":{"value":{}},"label":"b"}`
```html
<p>
  a:a
</p>
<b>
  b
</b>
```
## Change
```
UPDATE: b::text "a" => "b"
```

## Patch rejected (navigate)
