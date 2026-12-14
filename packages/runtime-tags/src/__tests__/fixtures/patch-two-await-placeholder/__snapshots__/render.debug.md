# Render `{"a":{},"b":{}}`
```html
<span>
  a1
</span>
<span>
  b1
</span>
```

# Update `{"a":{"value":"a2"},"b":{"value":"b2"}}`
```html
<span>
  a2
</span>
<span>
  b2
</span>
```
## Change
```
INSERT: em
REMOVE: em
REMOVE: span
REMOVE: span
INSERT: span:nth-of-type(1), span:nth-of-type(2)
```
