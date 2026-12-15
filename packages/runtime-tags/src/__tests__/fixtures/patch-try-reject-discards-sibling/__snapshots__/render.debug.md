# Render `{"first":{},"second":{}}`
```html
<em>
  a
</em>
<strong>
  b
</strong>
```

# Update `{"first":{"value":"discarded"},"second":{"value":{}}}`
```html
<p>
  failed
</p>
```
## Change
```
REMOVE: em
REMOVE: strong
INSERT: p
```

# Update `{"first":{"value":"c"},"second":{"value":"d"}}`
```html
<em>
  c
</em>
<strong>
  d
</strong>
```
## Change
```
REMOVE: p
INSERT: em
INSERT: strong
```
