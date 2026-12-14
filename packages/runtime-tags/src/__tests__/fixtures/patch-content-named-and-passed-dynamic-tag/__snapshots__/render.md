# Render `{"wrap":true,"named":true,"label":"a","tag":"span"}`
```html
<span>
  <b>
    a
  </b>
</span>
<b>
  a
</b>
```

# Update `{"wrap":false,"named":true,"label":"b","tag":"span"}`
```html
<b>
  b
</b>
```
## Change
```
REMOVE: span
UPDATE: b::text "a" => "b"
```

# Update `{"wrap":false,"named":true,"label":"c","tag":"span"}`
```html
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```
