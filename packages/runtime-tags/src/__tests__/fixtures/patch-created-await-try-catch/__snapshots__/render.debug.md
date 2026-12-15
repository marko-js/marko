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
```html
<b>
  boom
</b>
```
## Change
```
REMOVE: span
INSERT: b
```

# Update `{"show":false}`
## Change
```
REMOVE: b
```

# Update `{"show":true}`
```html
<b>
  boom
</b>
```
## Change
```
INSERT: em
REMOVE: em
INSERT: b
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
REMOVE: b
REMOVE: em
INSERT: span
```
