# Render `{"fail":false}`

# Update
```html
<span>
  ok
</span>
```
## Change
```
INSERT: span
INSERT: span::text("ok")
```

# Update `{"fail":true}`
```html
<b>
  oops
</b>
```
## Change
```
REMOVE: span
INSERT: b
```
