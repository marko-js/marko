# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update `{"patchResponse":{"frames":[{"stop":true},{}]},"expect":["commit","frame 1"]}`

# Update `{"patchResponse":{"frames":1},"expect":["commit"],"commit":"stop"}`

# Update `{"patchResponse":{"frames":1,"held":true},"expect":[],"stopped":true}`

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
