# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update `{"patchResponse":{"body":null,"status":412},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the server runs another build than this page's."
```

# Update `{"patchResponse":{"body":"","status":202},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

# Update `{"patchResponse":{"body":"<!doctype html>\n<p>b</p>\n"},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

# Update `{"patchResponse":{"build":"b2","frames":1},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

# Update `{"patchResponse":{"frames":1,"headers":{"content-type":"text/plain"}},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

# Update `{"patchResponse":{"frames":1,"headers":{"content-type":"application/octet-stream; name=\"javascript.txt\""}},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

# Update `{"patchResponse":{"body":"<!doctype html><p>b","held":true,"headers":{"content-type":"text/html"}},"expect":["fail"]}`
## Console
```
WARN "A patch rejected: the response is not a patch of this page's build."
```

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
