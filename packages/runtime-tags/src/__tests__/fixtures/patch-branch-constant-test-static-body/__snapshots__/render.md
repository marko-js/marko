# Render `{"show":false}`

# Update `{"show":true}`
```html
<span>
  a
</span>
<span>
  b
</span>
<p>
  last
</p>
```
## Change
```
INSERT: span:nth-of-type(1), span:nth-of-type(2), p
```

# Update `{"show":false}`
## Change
```
REMOVE: p
REMOVE: span
REMOVE: span
```

# Update `{"show":true}`
```html
<span>
  a
</span>
<span>
  b
</span>
<p>
  last
</p>
```
## Change
```
INSERT: span:nth-of-type(1), span:nth-of-type(2), p
```
