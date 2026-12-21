# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update `{"patchResponse":{"frames":1,"error":true},"expect":["commit","frame 1","applied","fail"]}`

# Update `{"patchResponse":{"frames":1,"cut":true},"expect":["commit","frame 1","applied","fail"]}`

# Update `{"label":"b"}`
```html
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```
