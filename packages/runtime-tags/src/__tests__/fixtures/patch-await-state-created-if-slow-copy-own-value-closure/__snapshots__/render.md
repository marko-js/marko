# Render `{"show":false,"label":"a","promise":{}}`

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`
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
