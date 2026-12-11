# Render `{"fail":false,"label":"a","data":{}}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"label":"L","data":{}}`
```html
<i>
  L
</i>
<b>
  L:l
</b>
```
## Change
```
REMOVE: p
INSERT: i
INSERT: b
```

# Update `{"fail":true,"label":"M","data":{}}`
```html
<i>
  L
</i>
<b>
  L:m
</b>
```
## Change
```
UPDATE: b::text@2 "l" => "m"
```

# Update followsTheOutsideValue
