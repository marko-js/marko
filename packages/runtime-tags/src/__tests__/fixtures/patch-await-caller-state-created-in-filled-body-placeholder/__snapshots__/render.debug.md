# Render `{"show":false,"data":{},"inner":{}}`
```html
<p>
  a
</p>
```

# Update `{"show":true,"data":{"value":"b"},"inner":{}}`
```html
<em>
  loading
</em>
```
## Change
```
REMOVE: p
INSERT: em
```

# Update placeholderShows

# Update `{"show":true,"data":{"value":"b"},"inner":{}}`
```html
<p>
  b
</p>
<b>
  i
</b>
```
## Change
```
REMOVE: em
INSERT: p, b
```

# Update bodyShows
