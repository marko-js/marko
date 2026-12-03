# Render `{"title":"b","fail":true,"slow":{"value":"s2"}}`
```html
<p>
  boom b
</p>
```

# Update
```html
<em>
  s2
</em>
```
## Change
```
REMOVE: p
INSERT: em
INSERT: em::text("s2")
```
