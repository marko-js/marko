# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update `{"patchResponse":{"body":null,"status":412},"expect":["fail"]}`

# Update `{"patchResponse":{"body":"","status":202},"expect":["fail"]}`

# Update `{"patchResponse":{"body":"<!doctype html>\n<p>b</p>\n"},"expect":["fail"]}`

# Update `{"patchResponse":{"build":"b2","frames":1},"expect":["fail"]}`

# Update `{"patchResponse":{"frames":1,"headers":{"content-type":"text/plain"}},"expect":["fail"]}`

# Update `{"patchResponse":{"frames":1,"headers":{"content-type":"application/octet-stream; name=\"javascript.txt\""}},"expect":["fail"]}`

# Update `{"patchResponse":{"body":"<!doctype html><p>b","held":true,"headers":{"content-type":"text/html"}},"expect":["fail"]}`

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
