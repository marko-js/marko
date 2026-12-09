# Render `{"items":[]}`

# Update `{"items":[{"id":"a"}]}`
```html
<b>
  row
</b>
```
## Change
```
INSERT: button
REMOVE: button
INSERT: b
UPDATE: button::text " " => "a"
```
