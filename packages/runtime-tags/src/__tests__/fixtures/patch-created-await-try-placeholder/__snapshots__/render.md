# Render `{"show":true}`
```html
<em>
  loading
</em>
```

# Update
```html
<span>
  done
</span>
```
## Change
```
REMOVE: em
INSERT: span
INSERT: span::text("done")
```

# Update `{"show":true}`

# Update `{"show":false}`
## Change
```
REMOVE: span
```

# Update `{"show":true}`
```html
<span>
  done
</span>
```
## Change
```
INSERT: em
REMOVE: em
INSERT: span
```

# Update `{"show":true}`
