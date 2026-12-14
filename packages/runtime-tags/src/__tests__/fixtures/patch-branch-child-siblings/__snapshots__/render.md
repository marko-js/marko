# Render `{"show":false}`

# Update `{"show":true}`
```html
<b>
  child
</b>
<b>
  child
</b>
```
## Change
```
INSERT: b:nth-of-type(1), b:nth-of-type(2)
```

# Update `{"show":false}`
## Change
```
REMOVE: b
REMOVE: b
```
