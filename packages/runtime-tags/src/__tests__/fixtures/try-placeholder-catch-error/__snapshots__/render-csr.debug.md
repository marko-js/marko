# Render `{"title":"b","fail":true,"slow":{"value":"s2"}}`

# Update
```html
<p>
  boom b
</p>
```
## Change
```
INSERT: p
REMOVE: p
INSERT: p
UPDATE: p::text " " => "boom b"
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
```
