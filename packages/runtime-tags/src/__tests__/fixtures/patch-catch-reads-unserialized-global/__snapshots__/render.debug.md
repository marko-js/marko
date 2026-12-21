# Render `{"msg":"a","$global":{"label":"g1"}}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"msg":"b","$global":{"label":"g2"}}`
```html
<b>
  caught g2
</b>
```
## Change
```
REMOVE: p
INSERT: b
```
