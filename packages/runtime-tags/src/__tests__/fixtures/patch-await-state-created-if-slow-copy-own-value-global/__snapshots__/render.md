# Render `{"show":false,"promise":{},"$global":{"flag":"f"}}`

# Update `{"show":true,"promise":{"value":"SECRET_server"},"$global":{"flag":"g"}}`
```html
<p>
  g:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "g"
UPDATE: p::text@2 "" => "a"
```
