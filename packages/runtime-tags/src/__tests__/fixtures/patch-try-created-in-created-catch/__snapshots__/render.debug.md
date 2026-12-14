# Render `{"msg":"a"}`
```html
<p>
  a
</p>
```

# Update `{"fail":true,"msg":"b"}`
```html
<em>
  b
</em>
```
## Change
```
INSERT: ::text("loading")
REMOVE: ::text("loading")
REMOVE: p
INSERT: em
```
