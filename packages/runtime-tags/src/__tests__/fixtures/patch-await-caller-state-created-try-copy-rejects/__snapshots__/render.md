# Render `{"show":false,"label":"a","promise":{},"inner":{}}`

# Update `{"show":true,"label":"b","promise":{},"inner":{}}`
```html
<p>
  b:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "b"
UPDATE: p::text@2 "" => "a"
```

## Patch rejected (navigate)
